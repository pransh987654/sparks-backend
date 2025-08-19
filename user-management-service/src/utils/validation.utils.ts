// utils/validation.util.ts
export const isEmailValid = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Simple regex to validate email
    return emailRegex.test(email);
};


// utils/validation.util.ts
export const isPhoneValid = (phone: string): boolean => {
    const phoneRegex = /^[1-9]\d{9,12}$/; // Starts with a non-zero digit and has between 10 to 13 digits
    return phoneRegex.test(phone);
};


