import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import toast from 'react-hot-toast';
import Modal from './common/Modal';
import Input from './common/Input';
import Button from './common/Button';
import { AttendanceList, Attendee, ExcelRow } from '../types';
import { createList, addAttendeesBulk } from '../services/database';
import { generateId } from '../services/cryptoService';
import { validateListName, validateValidityDays } from '../utils/validators';
import { addValidityDays, getCurrentTimestamp } from '../utils/dateHelpers';
import { generateQRTokenString } from '../services/qrService';
import { useLanguage } from '../contexts/LanguageContext';
import { ListTemplate } from './TemplateManager';

interface ListManagerProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialTemplate?: ListTemplate | null;
}

const ListManager: React.FC<ListManagerProps> = ({ isOpen, onClose, onSuccess, initialTemplate }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState<1 | 2>(1);
  const [listName, setListName] = useState('');
  const [description, setDescription] = useState('');
  const [validityDays, setValidityDays] = useState(7);
  const [validityHours, setValidityHours] = useState(0);
  const [validityMinutes, setValidityMinutes] = useState(0);
  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [excelData, setExcelData] = useState<ExcelRow[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize with template if provided
  useEffect(() => {
    if (initialTemplate) {
      setListName(initialTemplate.name);
      setDescription(initialTemplate.description);
      setValidityDays(initialTemplate.validityDays);
      setColumns(initialTemplate.columns);
      
      // Create dummy data for preview
      const dummyData: ExcelRow[] = [
        Object.fromEntries(initialTemplate.columns.map(col => [col, `Örnek ${col}`]))
      ];
      setExcelData(dummyData);
      setStep(2);
    }
  }, [initialTemplate]);

  const handleFileUpload = (file: File) => {
    setExcelFile(file);
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const workbook = XLSX.read(e.target?.result, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        const rawData = XLSX.utils.sheet_to_json(worksheet, { 
          raw: false, 
          defval: '', 
          blankrows: false,
          header: 1
        }) as any[][];

        if (rawData.length < 2) {
          toast.error(t('toast.excelMinRows'));
          return;
        }

        const headers = rawData[0] as string[];
        
        // Boş başlıkları temizle ve index bazlı sütun isimleri oluştur
        const validHeaders = headers.map((h, index) => {
          const headerStr = h && h.toString().trim();
          return headerStr || `Sütun ${index + 1}`;
        });
        
        setColumns(validHeaders);

        // Veri satırlarını işle
        const data: ExcelRow[] = rawData.slice(1)
          .filter((row: any[]) => row && row.length > 0 && row.some(cell => cell !== null && cell !== undefined && cell !== ''))
          .map((row: any[]) => {
            const rowData: ExcelRow = {};
            validHeaders.forEach((header, index) => {
              const cellValue = row[index];
              rowData[header] = cellValue !== null && cellValue !== undefined ? cellValue : '';
            });
            return rowData;
          });

        if (data.length === 0) {
          toast.error(t('toast.excelNoData'));
          return;
        }

        setExcelData(data);
        toast.success(`${data.length} ${t('toast.excelLoaded')}`);
        setStep(2);
      } catch (error) {
        toast.error(t('toast.excelError'));
        console.error(error);
      }
    };

    reader.readAsBinaryString(file);
  };

  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    const nameValidation = validateListName(listName);
    if (!nameValidation.valid) {
      newErrors.listName = nameValidation.error!;
    }

    const validityValidation = validateValidityDays(validityDays);
    if (!validityValidation.valid) {
      newErrors.validityDays = validityValidation.error!;
    }

    if (!excelFile) {
      newErrors.excelFile = 'Excel dosyası seçmelisiniz';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = async () => {
    console.log('=== handleCreate başladı ===');
    console.log('Excel data:', excelData);
    console.log('Columns:', columns);
    
    if (!validateStep1()) {
      console.error('Validasyon başarısız');
      return;
    }

    setLoading(true);

    try {
      const listId = generateId();
      const createdAt = getCurrentTimestamp();
      
      // Toplam geçerlilik süresini hesapla (gün + saat + dakika)
      const totalMinutes = (validityDays * 24 * 60) + (validityHours * 60) + validityMinutes;
      const totalDays = totalMinutes / (24 * 60);
      const expiryDate = addValidityDays(createdAt, totalDays);

      console.log('listId:', listId);
      console.log('createdAt:', createdAt);
      console.log('Geçerlilik:', `${validityDays} gün, ${validityHours} saat, ${validityMinutes} dakika`);
      console.log('expiryDate:', expiryDate);

      // Liste oluştur
      const newList: AttendanceList = {
        id: listId,
        name: listName,
        description,
        createdAt,
        validityDays,
        columns,
        attendeeCount: excelData.length
      };

      console.log('Liste oluşturuluyor:', JSON.stringify(newList, null, 2));
      
      try {
        await createList(newList);
        console.log('✓ Liste başarıyla oluşturuldu');
      } catch (listError) {
        console.error('✗ Liste oluşturma hatası:', listError);
        throw new Error(`Liste kaydedilemedi: ${listError instanceof Error ? listError.message : 'Bilinmeyen hata'}`);
      }

      // Katılımcıları oluştur
      console.log('Katılımcılar oluşturuluyor...');
      const attendees: Attendee[] = excelData.map((row, index) => {
        // Her satır için benzersiz ID oluştur
        const uniqueAttendeeId = generateId();
        
        // İlk sütunu isim olarak kullan, yoksa otomatik isim ver
        const firstName = columns[0] ? String(row[columns[0]] || '') : '';
        const name = firstName.trim() || `Katılımcı ${index + 1}`;
        
        // Tüm sütunları extraData'ya kaydet
        const extraData: Record<string, any> = {};
        columns.forEach(col => {
          extraData[col] = row[col];
        });

        // QR koda benzersiz ID'yi ata
        const qrToken = generateQRTokenString(
          uniqueAttendeeId,
          listId,
          expiryDate.getTime()
        );

        return {
          id: generateId(), // Database için internal ID
          listId,
          attendeeId: uniqueAttendeeId, // QR kod için unique ID
          name,
          extraData,
          qrToken,
          expiryDate,
          isPresent: false
        };
      });

      console.log(`${attendees.length} katılımcı oluşturuldu`);
      console.log('İlk katılımcı örneği:', attendees[0]);
      
      try {
        await addAttendeesBulk(attendees);
        console.log('✓ Tüm katılımcılar başarıyla eklendi');
      } catch (attendeeError) {
        console.error('✗ Katılımcı ekleme hatası:', attendeeError);
        throw new Error(`Katılımcılar kaydedilemedi: ${attendeeError instanceof Error ? attendeeError.message : 'Bilinmeyen hata'}`);
      }

      toast.success(t('list.success'));
      handleClose();
      onSuccess();
      console.log('=== handleCreate başarıyla tamamlandı ===');
    } catch (error) {
      console.error('!!! Liste oluşturma hatası !!!', error);
      console.error('Hata detayı:', {
        message: error instanceof Error ? error.message : 'Bilinmeyen hata',
        stack: error instanceof Error ? error.stack : undefined,
        error
      });
      const errorMessage = error instanceof Error ? error.message : t('listManager.unknownError');
      toast.error(`${t('listManager.createError')}: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setListName('');
    setDescription('');
    setValidityDays(7);
    setValidityHours(0);
    setValidityMinutes(0);
    setExcelFile(null);
    setExcelData([]);
    setColumns([]);
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={t('list.create')}
      size="lg"
    >
      <div className="space-y-6">
        {/* Step 1: Basic Info */}
        <div className="space-y-4">
          <Input
            label={t('list.name')}
            value={listName}
            onChange={setListName}
            placeholder={t('list.namePlaceholder')}
            required
            error={errors.listName}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('list.description')}
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('list.descPlaceholder')}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Geçerlilik Süresi */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('list.validity')} <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {/* Gün */}
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Gün</label>
                <input
                  type="number"
                  min="0"
                  max="365"
                  value={validityDays}
                  onChange={(e) => setValidityDays(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              {/* Saat */}
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Saat</label>
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={validityHours}
                  onChange={(e) => setValidityHours(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              {/* Dakika */}
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">Dakika</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={validityMinutes}
                  onChange={(e) => setValidityMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Toplam: {validityDays > 0 && `${validityDays} gün `}
              {validityHours > 0 && `${validityHours} saat `}
              {validityMinutes > 0 && `${validityMinutes} dakika`}
              {validityDays === 0 && validityHours === 0 && validityMinutes === 0 && 'Lütfen bir süre girin'}
            </p>
            {errors.validityDays && (
              <p className="text-sm text-red-500 mt-1">{errors.validityDays}</p>
            )}
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Excel Dosyası
              <span className="text-red-500 ml-1">*</span>
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg hover:border-blue-500 dark:hover:border-blue-400 transition-colors bg-gray-50 dark:bg-gray-700/50">
              <div className="space-y-1 text-center">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex text-sm text-gray-600 dark:text-gray-400">
                  <label className="relative cursor-pointer bg-white dark:bg-gray-700 rounded-md font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
                    <span>Dosya seç</span>
                    <input
                      type="file"
                      className="sr-only"
                      accept=".xlsx,.xls"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(file);
                      }}
                    />
                  </label>
                  <p className="pl-1">veya sürükle bırak</p>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">XLSX, XLS</p>
                {excelFile && (
                  <p className="text-sm text-green-600 font-medium mt-2">
                    ✓ {excelFile.name}
                  </p>
                )}
              </div>
            </div>
            {errors.excelFile && (
              <p className="text-sm text-red-500 mt-1">{errors.excelFile}</p>
            )}
          </div>
        </div>

        {/* Step 2: Preview */}
        {step === 2 && excelData.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Önizleme ({excelData.length} kişi)
            </h3>
            <div className="max-h-60 overflow-auto border border-gray-200 dark:border-gray-700 rounded-lg">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    {columns.map((col, idx) => (
                      <th
                        key={idx}
                        className="px-4 py-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {excelData.slice(0, 10).map((row, idx) => (
                    <tr key={idx}>
                      {columns.map((col, colIdx) => (
                        <td key={colIdx} className="px-4 py-3 text-sm text-gray-900 dark:text-gray-200">
                          {String(row[col] || '-')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {excelData.length > 10 && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                +{excelData.length - 10} kişi daha...
              </p>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            İptal
          </Button>
          <Button
            variant="primary"
            onClick={handleCreate}
            disabled={loading || excelData.length === 0}
          >
            {loading ? 'Oluşturuluyor...' : 'Liste Oluştur'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ListManager;

