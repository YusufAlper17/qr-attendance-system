import React, { useState } from 'react';
import { 
  CheckSquare, 
  XSquare, 
  Trash2, 
  Download,
  AlertTriangle
} from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from './common/Modal';
import Button from './common/Button';
import { Attendee } from '../types';
import { db } from '../services/database';
import { exportAttendanceToExcel } from '../services/exportService';
import { useLanguage } from '../contexts/LanguageContext';

interface BatchOperationsProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAttendees: Attendee[];
  listName: string;
  onSuccess: () => void;
}

const BatchOperations: React.FC<BatchOperationsProps> = ({
  isOpen,
  onClose,
  selectedAttendees,
  listName,
  onSuccess
}) => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);

  const handleMarkAsPresent = async () => {
    setLoading(true);
    try {
      for (const attendee of selectedAttendees) {
        await db.attendees.update(attendee.id, {
          isPresent: true,
          scannedAt: new Date()
        });
      }
      toast.success(`${selectedAttendees.length} ${t('batch.markedPresent')}`);
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(t('batch.operationFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsAbsent = async () => {
    setLoading(true);
    try {
      for (const attendee of selectedAttendees) {
        await db.attendees.update(attendee.id, {
          isPresent: false,
          scannedAt: undefined
        });
      }
      toast.success(`${selectedAttendees.length} ${t('batch.markedAbsent')}`);
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(t('batch.operationFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`${selectedAttendees.length} ${t('batch.deleteConfirm')}`)) {
      return;
    }

    setLoading(true);
    try {
      for (const attendee of selectedAttendees) {
        await db.attendees.delete(attendee.id);
      }
      toast.success(`${selectedAttendees.length} ${t('batch.deleted')}`);
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(t('batch.deleteFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      await exportAttendanceToExcel(selectedAttendees, listName);
      toast.success(t('batch.excelExported'));
    } catch (error) {
      toast.error(t('batch.exportFailed'));
    }
  };

  const operations = [
    {
      icon: CheckSquare,
      title: 'Geldi Olarak İşaretle',
      description: 'Seçili katılımcıları katıldı olarak işaretle',
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      action: handleMarkAsPresent
    },
    {
      icon: XSquare,
      title: 'Gelmedi Olarak İşaretle',
      description: 'Seçili katılımcıları katılmadı olarak işaretle',
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      action: handleMarkAsAbsent
    },
    {
      icon: Download,
      title: 'Excel Olarak İndir',
      description: 'Seçili katılımcıları Excel dosyası olarak kaydet',
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      action: handleExport
    },
    {
      icon: Trash2,
      title: 'Toplu Sil',
      description: 'Seçili katılımcıları listeden kalıcı olarak sil',
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      action: handleDelete,
      isDanger: true
    }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Toplu İşlemler"
      size="md"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <p className="text-sm text-blue-900 dark:text-blue-300">
            <strong>{selectedAttendees.length}</strong> katılımcı seçildi
          </p>
        </div>

        <div className="space-y-3">
          {operations.map((operation, index) => (
            <button
              key={index}
              onClick={operation.action}
              disabled={loading}
              className={`w-full p-4 ${operation.bgColor} rounded-xl hover:shadow-md transition-all text-left ${
                loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 ${operation.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <operation.icon className={`w-5 h-5 ${operation.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold ${operation.color}`}>
                    {operation.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {operation.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button variant="secondary" onClick={onClose}>
            Kapat
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default BatchOperations;

