import React, { useState, useEffect } from 'react';
import { UserPlus, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from './common/Modal';
import Button from './common/Button';
import Input from './common/Input';
import { Attendee, AttendanceList } from '../types';
import { addAttendeesBulk, db } from '../services/database';
import { generateId } from '../services/cryptoService';
import { generateQRTokenString } from '../services/qrService';
import { addValidityDays, getCurrentTimestamp } from '../utils/dateHelpers';
import { useLanguage } from '../contexts/LanguageContext';

interface AttendeeEditorProps {
  isOpen: boolean;
  onClose: () => void;
  list: AttendanceList;
  attendee?: Attendee;
  mode: 'add' | 'edit';
  onSuccess: () => void;
}

const AttendeeEditor: React.FC<AttendeeEditorProps> = ({
  isOpen,
  onClose,
  list,
  attendee,
  mode,
  onSuccess
}) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<Record<string, any>>(
    attendee?.extraData || Object.fromEntries(list.columns.map(col => [col, '']))
  );
  const [loading, setLoading] = useState(false);

  // Attendee değiştiğinde form verisini güncelle
  useEffect(() => {
    if (attendee && mode === 'edit') {
      setFormData(attendee.extraData || {});
    } else if (mode === 'add') {
      setFormData(Object.fromEntries(list.columns.map(col => [col, ''])));
    }
  }, [attendee, mode, list.columns]);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (mode === 'add') {
        // Yeni katılımcı ekle
        const uniqueAttendeeId = generateId();
        const createdAt = getCurrentTimestamp();
        const expiryDate = addValidityDays(createdAt, list.validityDays);
        
        const firstName = list.columns[0] ? String(formData[list.columns[0]] || '') : '';
        const name = firstName.trim() || 'Yeni Katılımcı';

        const qrToken = generateQRTokenString(
          uniqueAttendeeId,
          list.id,
          expiryDate.getTime()
        );

        const newAttendee: Attendee = {
          id: generateId(),
          listId: list.id,
          attendeeId: uniqueAttendeeId,
          name,
          extraData: formData,
          qrToken,
          expiryDate,
          isPresent: false
        };

        await addAttendeesBulk([newAttendee]);
        
        // Liste katılımcı sayısını güncelle
        await db.lists.update(list.id, {
          attendeeCount: (list.attendeeCount || 0) + 1
        });

        toast.success(t('attendeeEditor.added'));
      } else if (mode === 'edit' && attendee) {
        // Mevcut katılımcıyı güncelle
        const firstName = list.columns[0] ? String(formData[list.columns[0]] || '') : '';
        const name = firstName.trim() || attendee.name;

        await db.attendees.update(attendee.id, {
          name,
          extraData: formData
        });

        toast.success(t('attendeeEditor.updated'));
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error('Katılımcı kaydetme hatası:', error);
      toast.error(t('attendeeEditor.saveError'));
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (column: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [column]: value
    }));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'add' ? 'Yeni Katılımcı Ekle' : 'Katılımcı Düzenle'}
      size="lg"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <UserPlus className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <p className="text-sm text-blue-900 dark:text-blue-300">
            {mode === 'add' 
              ? 'Yeni katılımcı bilgilerini girin' 
              : 'Katılımcı bilgilerini güncelleyin'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto p-1">
          {list.columns.map((column, index) => (
            <Input
              key={index}
              label={column}
              value={formData[column] || ''}
              onChange={(value) => handleInputChange(column, value)}
              placeholder={`${column} girin...`}
            />
          ))}
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={loading}
            icon={<X className="w-4 h-4" />}
          >
            İptal
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={loading}
            icon={mode === 'add' ? <UserPlus className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          >
            {loading ? 'Kaydediliyor...' : mode === 'add' ? 'Ekle' : 'Güncelle'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default AttendeeEditor;

