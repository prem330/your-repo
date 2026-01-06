export const required = (value, msg = 'Required') => {
  if (!value || String(value).trim() === '') throw new Error(msg);
};

export const isEmail = (value) => /\S+@\S+\.\S+/.test(value);
