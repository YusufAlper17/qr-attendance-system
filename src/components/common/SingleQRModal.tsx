import React, { useEffect, useState, useCallback } from 'react';
import Modal from './Modal';
import Button from './Button';
import Loading from './Loading';
import { Attendee } from '../../types';
import { generateQRCode } from '../../services/qrService';
import { formatDate } from '../../utils/dateHelpers';
import { useLanguage } from '../../contexts/LanguageContext';
import toast from 'react-hot-toast';

interface SingleQRModalProps {
  isOpen: boolean;
  onClose: () => void;
  attendee: Attendee | null;
}

const SingleQRModal: React.FC<SingleQRModalProps> = ({ isOpen, onClose, attendee }) => {
  const { t } = useLanguage();
  const [qrCode, setQrCode] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const generateQR = useCallback(async () => {
    if (!attendee) return;
    
    setLoading(true);
    try {
      const expiryTime = attendee.expiryDate instanceof Date 
        ? attendee.expiryDate.getTime() 
        : new Date(attendee.expiryDate).getTime();
      
      const qr = await generateQRCode(
        attendee.attendeeId,
        attendee.listId,
        expiryTime
      );
      setQrCode(qr);
    } catch (error) {
      console.error('QR kod oluşturma hatası:', error);
      toast.error(t('toast.qrDownloadError'));
    } finally {
      setLoading(false);
    }
  }, [attendee, t]);

  useEffect(() => {
    if (attendee && isOpen) {
      generateQR();
    }
  }, [attendee, isOpen, generateQR]);

  const handleDownload = () => {
    if (!qrCode || !attendee) return;
    
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = `${attendee.name}_QR.png`;
    link.click();
    toast.success(t('toast.qrDownloaded'));
  };

  if (!attendee) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${attendee.name} - QR Kod`}
      size="md"
    >
      <div className="flex flex-col items-center space-y-6">
        {loading ? (
          <Loading size="lg" text="QR kod oluşturuluyor..." />
        ) : qrCode ? (
          <>
            {/* QR Kod */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <img 
                src={qrCode} 
                alt={`${attendee.name} QR Code`}
                className="w-64 h-64"
              />
            </div>

            {/* Bilgiler */}
            <div className="w-full space-y-3 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">İsim:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{attendee.name}</span>
              </div>
              
              {/* ExtraData bilgilerini göster */}
              {Object.entries(attendee.extraData).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{key}:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{String(value)}</span>
                </div>
              ))}
              
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Durum:</span>
                <span className={`font-semibold ${attendee.isPresent ? 'text-green-600' : 'text-red-600'}`}>
                  {attendee.isPresent ? 'Geldi' : 'Gelmedi'}
                </span>
              </div>
              
              {attendee.scannedAt && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Taranma:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatDate(attendee.scannedAt)}
                  </span>
                </div>
              )}
              
              <div className="flex justify-between text-xs">
                <span className="text-gray-500 dark:text-gray-500">Geçerlilik:</span>
                <span className="text-gray-500 dark:text-gray-500">
                  {formatDate(attendee.expiryDate)}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 w-full">
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleDownload}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                }
              >
                İndir
              </Button>
              <Button
                variant="secondary"
                className="flex-1"
                onClick={onClose}
              >
                Kapat
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">QR kod yüklenemedi</p>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default SingleQRModal;

