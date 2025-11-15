export const maskEmail = (email: string) => {
  const [local, domain] = email.split('@');
  if (!local || !domain) {
    return email;
  }

  const maskedLocal = `${local[0]}***${local.slice(-1)}`;
  return `${maskedLocal}@${domain}`;
};

export const maskPhone = (phone: string) => {
  if (!phone) {
    return phone;
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length <= 4) {
    return '*'.repeat(digits.length);
  }

  return digits.slice(-4).padStart(digits.length, '*');
};
