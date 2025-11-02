import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Attendee } from '../types';
import Modal from './common/Modal';
import Button from './common/Button';
import { generateQRCode } from '../services/qrService';
import { exportSingleQRCodePNG } from '../services/exportService';
import { formatDateShort } from '../utils/dateHelpers';
import { useLanguage } from '../contexts/LanguageContext';

interface QRGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  attendees: Attendee[];
  listName: string;
}

const QRGenerator: React.FC<QRGeneratorProps> = ({
  isOpen,
  onClose,
  attendees,
  listName
}) => {
  const { t } = useLanguage();
  const [qrCodes, setQrCodes] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (isOpen && attendees.length > 0) {
      generateAllQRCodes();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, attendees]);

  const generateAllQRCodes = async () => {
    setLoading(true);
    const codes: Record<string, string> = {};

    try {
      for (const attendee of attendees) {
        const qrDataUrl = await generateQRCode(
          attendee.attendeeId,
          attendee.listId,
          attendee.expiryDate.getTime()
        );
        codes[attendee.id] = qrDataUrl;
      }
      setQrCodes(codes);
    } catch (error) {
      toast.error(t('toast.qrCodesError'));
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadSingle = async (attendee: Attendee) => {
    try {
      await exportSingleQRCodePNG(attendee);
      toast.success(`${attendee.name} ${t('ui.qrForDownloaded')}`);
    } catch (error) {
      toast.error(t('toast.qrDownloadError'));
    }
  };

  const filteredAttendees = attendees.filter((attendee) =>
    attendee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    attendee.attendeeId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${listName} - ${t('qr.title')}`}
      size="xl"
    >
      <div className="space-y-4">
        {/* Search */}
        <input
          type="text"
          placeholder={t('ui.searchNameOrId')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
        />

        {/* Info */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            <strong>{t('ui.totalQRCodes')} {attendees.length} {t('ui.qrCodesCanDownload')}</strong>
          </p>
        </div>

        {/* QR Grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto">
            {filteredAttendees.map((attendee) => (
              <div
                key={attendee.id}
                className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-750 rounded-lg p-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col items-center">
                  {/* QR Code */}
                  {qrCodes[attendee.id] ? (
                    <img
                      src={qrCodes[attendee.id]}
                      alt={`QR ${attendee.name}`}
                      className="w-48 h-48 mb-3 rounded"
                    />
                  ) : (
                    <div className="w-48 h-48 bg-gray-200 dark:bg-gray-700 mb-3 flex items-center justify-center rounded">
                      <span className="text-gray-500 dark:text-gray-400">{t('qr.loading')}</span>
                    </div>
                  )}

                  {/* Info */}
                  <h3 className="font-semibold text-gray-900 dark:text-white text-center mb-1">
                    {attendee.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('attendance.id')}: {attendee.attendeeId}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                    {t('qr.validity')}: {formatDateShort(attendee.expiryDate)}
                  </p>

                  {/* Status Badge */}
                  {attendee.isPresent && (
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs rounded-full mb-3">
                      ✓ {t('qr.participated')}
                    </span>
                  )}

                  {/* Download Button */}
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleDownloadSingle(attendee)}
                    icon={
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    }
                  >
                    {t('qr.download')}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredAttendees.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">{t('attendance.noResults')}</p>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default QRGenerator;

