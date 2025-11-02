import CryptoJS from 'crypto-js';
import { QRTokenPayload, QRToken } from '../types';

// Secret key - environment variable'dan al
const SECRET_KEY = process.env.REACT_APP_SECRET_KEY || 'qr-attendance-fallback-key-2024';

/**
 * Unicode string'i Base64'e çevirir (Türkçe karakter desteği ile)
 */
const utf8ToBase64 = (str: string): string => {
  try {
    // UTF-8 encode edip sonra Base64'e çevir
    return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (match, p1) => {
      return String.fromCharCode(parseInt(p1, 16));
    }));
  } catch (error) {
    console.error('Base64 encoding hatası:', error);
    throw new Error('String encode edilemedi');
  }
};

/**
 * Base64'ü Unicode string'e çevirir (Türkçe karakter desteği ile)
 */
const base64ToUtf8 = (str: string): string => {
  try {
    // Base64'ten decode edip UTF-8'e çevir
    return decodeURIComponent(Array.prototype.map.call(atob(str), (c: string) => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
  } catch (error) {
    console.error('Base64 decoding hatası:', error);
    throw new Error('String decode edilemedi');
  }
};

/**
 * QR token payload'ı şifreler ve signature oluşturur
 */
export const createQRToken = (payload: QRTokenPayload): string => {
  const payloadString = JSON.stringify(payload);
  const signature = CryptoJS.HmacSHA256(payloadString, SECRET_KEY).toString();
  
  const token: QRToken = {
    payload,
    signature
  };
  
  // Base64 encode (Türkçe karakter desteği ile)
  const tokenString = JSON.stringify(token);
  return utf8ToBase64(tokenString);
};

/**
 * QR token'ı decode eder ve signature'ı doğrular
 */
export const verifyQRToken = (tokenString: string): { valid: boolean; payload?: QRTokenPayload; error?: string } => {
  try {
    // Base64 decode (Türkçe karakter desteği ile)
    const decoded = base64ToUtf8(tokenString);
    const token: QRToken = JSON.parse(decoded);
    
    // Signature doğrulama
    const payloadString = JSON.stringify(token.payload);
    const expectedSignature = CryptoJS.HmacSHA256(payloadString, SECRET_KEY).toString();
    
    if (token.signature !== expectedSignature) {
      return { valid: false, error: 'Geçersiz QR kod' };
    }
    
    // Geçerlilik tarihi kontrolü
    const now = Date.now();
    if (token.payload.exp < now) {
      return { valid: false, error: 'QR kodun süresi dolmuş', payload: token.payload };
    }
    
    return { valid: true, payload: token.payload };
  } catch (error) {
    console.error('QR token doğrulama hatası:', error);
    return { valid: false, error: 'QR kod okunamadı' };
  }
};

/**
 * Rastgele ID oluşturur
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

