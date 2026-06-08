// --- DATE HELPERS ---
export const getTodayDate = () => new Date();

export const getTomorrowDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow;
};

export const getThreeDaysLaterDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 4);
  return date;
};

export const formatDateInput = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const calculateNights = (inStr, outStr) => {
  if (!inStr || !outStr) return 1;
  const inD = new Date(inStr);
  const outD = new Date(outStr);
  if (inD && outD && outD > inD) {
    return Math.ceil((outD.getTime() - inD.getTime()) / (1000 * 3600 * 24));
  }
  return 1;
};
