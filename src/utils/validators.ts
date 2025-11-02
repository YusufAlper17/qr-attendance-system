export const validateListName = (name: string): { valid: boolean; error?: string } => {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'Liste adı boş olamaz' };
  }
  if (name.length > 100) {
    return { valid: false, error: 'Liste adı çok uzun (max 100 karakter)' };
  }
  return { valid: true };
};

export const validateValidityDays = (days: number): { valid: boolean; error?: string } => {
  if (!days || days < 1) {
    return { valid: false, error: 'Geçerlilik süresi en az 1 gün olmalı' };
  }
  if (days > 365) {
    return { valid: false, error: 'Geçerlilik süresi en fazla 365 gün olabilir' };
  }
  return { valid: true };
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

