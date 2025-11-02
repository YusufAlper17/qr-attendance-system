import { format, addDays, isPast } from 'date-fns';
import { tr } from 'date-fns/locale';

export const formatDate = (date: Date): string => {
  return format(date, 'dd/MM/yyyy HH:mm', { locale: tr });
};

export const formatDateShort = (date: Date): string => {
  return format(date, 'dd/MM/yyyy');
};

export const formatDateTime = (date: Date): string => {
  return format(date, 'dd/MM/yyyy HH:mm:ss', { locale: tr });
};

export const formatTime = (date: Date): string => {
  return format(date, 'HH:mm');
};

export const addValidityDays = (startDate: Date, days: number): Date => {
  return addDays(startDate, days);
};

export const isExpired = (expiryDate: Date): boolean => {
  return isPast(expiryDate);
};

export const isValidDate = (date: Date): boolean => {
  return date instanceof Date && !isNaN(date.getTime());
};

export const getCurrentTimestamp = (): Date => {
  return new Date();
};

