export const generateOtp = (length = 6): string =>
  Math.floor(Math.random() * Math.pow(10, length))
    .toString()
    .padStart(length, '0');
