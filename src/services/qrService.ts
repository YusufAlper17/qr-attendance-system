import QRCode from 'qrcode';
import { createQRToken, verifyQRToken } from './cryptoService';
import { QRTokenPayload, ScanResult, Attendee } from '../types';
import { getAttendeeByAttendeeId, markAttendance } from './database';
import { getCurrentTimestamp } from '../utils/dateHelpers';

/**
 * Katılımcı için QR kod oluştur
 */
export const generateQRCode = async (
  attendeeId: string,
  listId: string,
  expiryTimestamp: number
): Promise<string> => {
  const payload: QRTokenPayload = {
    id: attendeeId,
    listId,
    exp: expiryTimestamp
  };

  const token = createQRToken(payload);
  
  // QR kodu oluştur (base64 data URL döner)
  try {
    const qrDataUrl = await QRCode.toDataURL(token, {
      width: 300,
      margin: 2,
      errorCorrectionLevel: 'M'
    });
    return qrDataUrl;
  } catch (error) {
    throw new Error('QR kod oluşturulamadı');
  }
};

/**
 * QR kod canvas'a çizdir ve blob olarak döndür
 */
export const generateQRCodeBlob = async (
  attendeeId: string,
  listId: string,
  expiryTimestamp: number
): Promise<Blob> => {
  const payload: QRTokenPayload = {
    id: attendeeId,
    listId,
    exp: expiryTimestamp
  };

  const token = createQRToken(payload);
  
  const canvas = document.createElement('canvas');
  
  try {
    await QRCode.toCanvas(canvas, token, {
      width: 300,
      margin: 2,
      errorCorrectionLevel: 'M'
    });
    
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('QR kod blob oluşturulamadı'));
        }
      });
    });
  } catch (error) {
    throw new Error('QR kod oluşturulamadı');
  }
};

/**
 * QR token string'i oluştur (token içeriği)
 */
export const generateQRTokenString = (
  attendeeId: string,
  listId: string,
  expiryTimestamp: number
): string => {
  const payload: QRTokenPayload = {
    id: attendeeId,
    listId,
    exp: expiryTimestamp
  };

  return createQRToken(payload);
};

/**
 * Taranan QR kodu doğrula ve yoklama işaretle
 */
export const processQRScan = async (scannedToken: string): Promise<ScanResult> => {
  // Token'ı doğrula
  const verification = verifyQRToken(scannedToken);
  
  if (!verification.valid) {
    if (verification.error === 'QR kodun süresi dolmuş') {
      return {
        success: false,
        message: 'QR kodun geçerlilik süresi dolmuş',
        error: 'expired'
      };
    }
    return {
      success: false,
      message: verification.error || 'Geçersiz QR kod',
      error: 'invalid'
    };
  }

  const payload = verification.payload!;
  
  // Katılımcıyı bul
  const attendee = await getAttendeeByAttendeeId(payload.listId, payload.id);
  
  if (!attendee) {
    return {
      success: false,
      message: 'Katılımcı bulunamadı',
      error: 'not_found'
    };
  }

  // Daha önce taranmış mı kontrol et
  if (attendee.isPresent) {
    return {
      success: false,
      message: `${attendee.name} zaten kayıt edilmiş`,
      error: 'already_scanned',
      attendee
    };
  }

  // Yoklamayı işaretle
  const scannedAt = getCurrentTimestamp();
  await markAttendance(attendee.id, scannedAt);

  // Güncellenmiş katılımcıyı döndür
  const updatedAttendee: Attendee = {
    ...attendee,
    isPresent: true,
    scannedAt
  };

  return {
    success: true,
    message: `Hoş geldiniz, ${attendee.name}!`,
    attendee: updatedAttendee
  };
};

/**
 * Canvas üzerine QR kod + isim çizdir (PDF için)
 */
export const generateQRWithLabel = async (
  attendeeId: string,
  listId: string,
  expiryTimestamp: number,
  label: string
): Promise<HTMLCanvasElement> => {
  const payload: QRTokenPayload = {
    id: attendeeId,
    listId,
    exp: expiryTimestamp
  };

  const token = createQRToken(payload);
  
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 450;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context oluşturulamadı');
  }

  // QR kodu geçici canvas'a çiz
  const qrCanvas = document.createElement('canvas');
  await QRCode.toCanvas(qrCanvas, token, {
    width: 300,
    margin: 2,
    errorCorrectionLevel: 'M'
  });

  // Ana canvas'a çiz
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // QR kodu ortala
  const qrX = (canvas.width - qrCanvas.width) / 2;
  ctx.drawImage(qrCanvas, qrX, 20);
  
  // İsim etiketi
  ctx.fillStyle = 'black';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(label, canvas.width / 2, qrCanvas.height + 60);
  
  return canvas;
};

