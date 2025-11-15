export const maskEmail = (email?: string): string | undefined => {
  if (!email || !email.includes('@')) return email;
  const [local, domain] = email.split('@');
  if (local.length <= 2) return `**@${domain}`;
  return `${local[0]}***${local[local.length - 1]}@${domain}`;
};

export const maskPhone = (phone?: string): string | undefined => {
  if (!phone || phone.length < 4) return phone;
  const visible = phone.slice(-4);
  return `***${visible}`;
};
