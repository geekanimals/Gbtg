// Dates and money the way they are read in India.
const inIndia = { timeZone: 'Asia/Kolkata' };

export const toDate = (value) =>
  new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...inIndia,
  });

export const toDateTime = (value) =>
  new Date(value).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    ...inIndia,
  });

export const toRupees = (value) => `₹${Number(value).toLocaleString('en-IN')}`;
