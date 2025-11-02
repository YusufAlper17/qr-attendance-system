// TypeScript Type Definitions

export interface AttendanceList {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  validityDays: number;
  columns: string[];
  attendeeCount: number;
}

export interface Attendee {
  id: string;
  listId: string;
  attendeeId: string;
  name: string;
  extraData: Record<string, any>;
  qrToken: string;
  expiryDate: Date;
  scannedAt?: Date;
  isPresent: boolean;
}

export interface QRTokenPayload {
  id: string;
  listId: string;
  exp: number;
}

export interface QRToken {
  payload: QRTokenPayload;
  signature: string;
}

export interface ScanResult {
  success: boolean;
  attendee?: Attendee;
  message: string;
  error?: 'expired' | 'invalid' | 'not_found' | 'already_scanned';
}

export interface ExportOptions {
  format: 'pdf' | 'zip' | 'single-png';
  listId: string;
  attendeeIds?: string[];
}

export interface ListStatistics {
  total: number;
  present: number;
  absent: number;
  percentage: number;
}

export interface ExcelRow {
  [key: string]: string | number | undefined;
}

