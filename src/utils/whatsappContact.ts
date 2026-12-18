export const PIXELCRAFT_WHATSAPP_NUMBER = '918160888895';

export interface WhatsAppFormValues {
  fullName: string;
  mobileNumber: string;
  service?: string | null;
}

export interface WhatsAppFormErrors {
  fullName?: string;
  mobileNumber?: string;
}

/**
 * Normalizes raw mobile number input for an Indian (+91) 10-digit field.
 * Strips non-digit characters and strips leading +91/91 or 0 if pasted with a prefix.
 */
export function normalizeIndianMobileInput(raw: string): string {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, '');

  if (trimmed.startsWith('+91') && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  return digits;
}

export function validateWhatsAppForm(values: WhatsAppFormValues): WhatsAppFormErrors {
  const errors: WhatsAppFormErrors = {};
  const trimmedName = values.fullName.trim();
  const mobileDigits = normalizeIndianMobileInput(values.mobileNumber);

  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!mobileDigits) {
    errors.mobileNumber = 'Please enter your mobile number.';
  } else if (!/^\d{10}$/.test(mobileDigits) || /^0{10}$/.test(mobileDigits)) {
    errors.mobileNumber = 'Enter a valid 10-digit mobile number.';
  }

  return errors;
}

export function buildWhatsAppMessage(values: WhatsAppFormValues): string {
  const visitorName = values.fullName.trim();
  const selectedService = values.service?.trim();
  const interestLine = selectedService
    ? `I'm interested in your ${selectedService} service.`
    : "I'm interested in your services.";

  return `Hello PixelCraft Team! 👋

I'm ${visitorName}

${interestLine}

I'd like to know more about PixelCraft | Creative Studio.

Looking forward to hearing from you!

Thank you.`;
}

export function buildWhatsAppUrl(values: WhatsAppFormValues): string {
  const message = buildWhatsAppMessage(values);
  return `https://wa.me/${PIXELCRAFT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
