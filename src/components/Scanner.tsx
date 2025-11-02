import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import toast from 'react-hot-toast';
import { processQRScan } from '../services/qrService';
import { ScanResult } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface ScannerProps {
  onClose: () => void;
  onScanSuccess?: (result: ScanResult) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onClose, onScanSuccess }) => {
  const { t } = useLanguage();
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [lastScanResult, setLastScanResult] = useState<ScanResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [scannerId] = useState(`qr-scanner-${Math.random().toString(36).substring(7)}`);
  const isScannerRunning = useRef(false);
  const lastScannedCode = useRef<string>('');

  useEffect(() => {
    const startCamera = async () => {
      try {
        if (scannerRef.current && isScannerRunning.current) {
          try {
            await scannerRef.current.stop();
            isScannerRunning.current = false;
          } catch (error) {
            console.error("Scanner durdurma hatası:", error);
          }
          scannerRef.current = null;
        }

        console.log("Kamera başlatılıyor...");
        scannerRef.current = new Html5Qrcode(scannerId);
        
        const cameras = await Html5Qrcode.getCameras();
        console.log("Bulunan kameralar:", cameras);
        
        if (!cameras || cameras.length === 0) {
          throw new Error('Kamera bulunamadı');
        }

        const config = {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0
        };

        const handleQRScan = async (decodedText: string) => {
          // Aynı kodu tekrar okumayı engelle (2 saniye)
          if (lastScannedCode.current === decodedText || isProcessing) {
            return;
          }

          lastScannedCode.current = decodedText;
          setIsProcessing(true);

          try {
            const result = await processQRScan(decodedText);
            setLastScanResult(result);

            if (result.success) {
              const welcomeMsg = `${t('qrService.welcome')}, ${result.attendee?.name}!`;
              toast.success(welcomeMsg, {
                icon: '✅',
                duration: 3000
              });
              
              if (onScanSuccess) {
                onScanSuccess(result);
              }
            } else {
              if (result.error === 'expired') {
                toast.error(t('qrService.expired'), {
                  icon: '⏰',
                  duration: 4000
                });
              } else if (result.error === 'already_scanned') {
                const alreadyMsg = `${result.attendee?.name} ${t('qrService.alreadyScanned')}`;
                toast(alreadyMsg, {
                  icon: 'ℹ️',
                  duration: 3000
                });
              } else if (result.error === 'not_found') {
                toast.error(t('qrService.notFound'), {
                  icon: '❌',
                  duration: 3000
                });
              } else {
                toast.error(t('qrService.invalid'), {
                  icon: '❌',
                  duration: 3000
                });
              }
            }
          } catch (error) {
            toast.error(t('qrService.invalid'));
            console.error(error);
          } finally {
            // 2 saniye sonra tekrar taramaya izin ver
            setTimeout(() => {
              lastScannedCode.current = '';
              setIsProcessing(false);
            }, 2000);
          }
        };

        const handleQRScanError = (errorMessage: string) => {
          // Tarama hatası (sürekli arar, hata göstermeye gerek yok)
        };

        // Önce arka kamera ile dene
        let cameraStarted = false;
        try {
          console.log("Arka kamera ile deneniyor (facingMode: environment)...");
          await scannerRef.current.start(
            { facingMode: "environment" },
            config,
            handleQRScan,
            handleQRScanError
          );
          cameraStarted = true;
          console.log("Arka kamera başarıyla başlatıldı");
        } catch (error) {
          console.warn("Arka kamera başlatılamadı, ön kamera deneniyor...", error);
          
          // Arka kamera başarısız olursa ön kamera ile dene
          try {
            await scannerRef.current.start(
              { facingMode: "user" },
              config,
              handleQRScan,
              handleQRScanError
            );
            cameraStarted = true;
            console.log("Ön kamera başarıyla başlatıldı");
          } catch (error2) {
            console.warn("Ön kamera da başarısız, doğrudan kamera ID ile deneniyor...", error2);
            
            // FacingMode başarısız olursa, doğrudan ilk kamerayı kullan
            const cameraId = cameras[cameras.length > 1 ? cameras.length - 1 : 0].id;
            console.log("Kamera ID ile başlatılıyor:", cameraId);
            await scannerRef.current.start(
              cameraId,
              config,
              handleQRScan,
              handleQRScanError
            );
            cameraStarted = true;
            console.log("Kamera ID ile başarıyla başlatıldı");
          }
        }

        if (cameraStarted) {
          isScannerRunning.current = true;
          setCameraError(null);
          console.log("Kamera başarıyla çalışıyor");
        }
      } catch (error) {
        console.error("Kamera başlatma hatası:", error);
        
        let errorMessage = "Kamera başlatılamadı";
        if (error instanceof DOMException) {
          switch (error.name) {
            case 'NotAllowedError':
              errorMessage = "Kamera izni reddedildi. Lütfen tarayıcı ayarlarından kamera izinlerini kontrol edin.";
              break;
            case 'NotFoundError':
              errorMessage = "Kamera bulunamadı. Lütfen cihazınızda kamera olduğundan emin olun.";
              break;
            case 'NotReadableError':
              errorMessage = "Kamera kullanılamıyor. Başka bir uygulama kamerayı kullanıyor olabilir.";
              break;
            case 'OverconstrainedError':
              errorMessage = "Kamera ayarları desteklenmiyor. Lütfen farklı bir tarayıcı deneyin.";
              break;
          }
        } else if (error instanceof Error) {
          errorMessage = `Kamera hatası: ${error.message}`;
        }
        
        setCameraError(errorMessage);
        toast.error(errorMessage);
      }
    };

    startCamera();

    return () => {
      const cleanup = async () => {
        if (scannerRef.current && isScannerRunning.current) {
          try {
            await scannerRef.current.stop();
            isScannerRunning.current = false;
          } catch (error) {
            console.error("Cleanup hatası:", error);
          }
        }
      };
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scannerId]);

  const handleClose = async () => {
    if (scannerRef.current && isScannerRunning.current) {
      try {
        await scannerRef.current.stop();
        isScannerRunning.current = false;
      } catch (error) {
        console.error("Kamera kapatma hatası:", error);
      }
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 dark:bg-opacity-95 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 dark:bg-blue-700 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">{t('scanner.title')}</h2>
              <p className="text-blue-100 dark:text-blue-200 text-sm mt-1">{t('scanner.subtitle')}</p>
            </div>
            <button
              onClick={handleClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scanner Area */}
        <div className="p-6">
          <div 
            id={scannerId}
            className="rounded-xl overflow-hidden shadow-lg bg-black"
            style={{ maxWidth: '500px', margin: '0 auto' }}
          />

          {/* Last Scan Result */}
          {lastScanResult && (
            <div className={`mt-4 p-4 rounded-lg ${
              lastScanResult.success 
                ? 'bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 dark:border-green-400' 
                : 'bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 dark:border-red-400'
            }`}>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  {lastScanResult.success ? (
                    <svg className="h-6 w-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ) : (
                    <svg className="h-6 w-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${
                    lastScanResult.success ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'
                  }`}>
                    {lastScanResult.message}
                  </p>
                  {lastScanResult.attendee && (
                    <p className={`text-sm mt-1 ${
                      lastScanResult.success ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                    }`}>
                      ID: {lastScanResult.attendee.attendeeId}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {cameraError && (
            <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
              <div className="flex items-start">
                <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="ml-3 text-sm text-red-700">{cameraError}</p>
              </div>
            </div>
          )}

          {/* Processing Indicator */}
          {isProcessing && (
            <div className="mt-4 text-center">
              <div className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600 dark:border-blue-400" />
                <span className="text-sm font-medium">{t('scanner.processing')}</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-gray-900 px-6 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 dark:bg-green-400 rounded-full animate-pulse" />
              <span>{t('scanner.active')}</span>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium"
            >
              {t('scanner.close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scanner;

