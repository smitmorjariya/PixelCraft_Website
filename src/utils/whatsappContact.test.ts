import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PIXELCRAFT_WHATSAPP_NUMBER,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  normalizeIndianMobileInput,
  validateWhatsAppForm,
} from './whatsappContact';

test('uses existing PixelCraft WhatsApp number without alteration', () => {
  assert.equal(PIXELCRAFT_WHATSAPP_NUMBER, '918160888895');
});

test('normalizes pasted +91, 91, leading 0, and spaced mobile numbers', () => {
  assert.equal(normalizeIndianMobileInput('98765 43210'), '9876543210');
  assert.equal(normalizeIndianMobileInput('+91 98765-43210'), '9876543210');
  assert.equal(normalizeIndianMobileInput('919876543210'), '9876543210');
  assert.equal(normalizeIndianMobileInput('09876543210'), '9876543210');
});

test('validates required full name and 10-digit +91 mobile number', () => {
  const emptyErrors = validateWhatsAppForm({ fullName: '   ', mobileNumber: '' });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.mobileNumber);

  const shortErrors = validateWhatsAppForm({ fullName: 'A', mobileNumber: '98765' });
  assert.ok(shortErrors.fullName);
  assert.ok(shortErrors.mobileNumber);

  const zeroErrors = validateWhatsAppForm({ fullName: 'Aarav Patel', mobileNumber: '0000000000' });
  assert.equal(zeroErrors.fullName, undefined);
  assert.ok(zeroErrors.mobileNumber);

  const validErrors = validateWhatsAppForm({ fullName: 'Aarav Patel', mobileNumber: '9876543210' });
  assert.deepEqual(validErrors, {});
});

test('builds exact WhatsApp message template without mobile number and encodes wa.me link', () => {
  const url = buildWhatsAppUrl({
    fullName: '  Aarav Patel  ',
    mobileNumber: '+91 98765 43210',
  });

  assert.ok(url.startsWith('https://wa.me/918160888895?text='));

  const parsed = new URL(url);
  const decodedMessage = parsed.searchParams.get('text');

  assert.ok(decodedMessage);
  assert.equal(decodedMessage.includes('9876543210'), false);
  assert.equal(decodedMessage.includes('+91'), false);
  assert.equal(
    decodedMessage,
    buildWhatsAppMessage({ fullName: 'Aarav Patel', mobileNumber: '9876543210' })
  );
  assert.equal(
    decodedMessage,
    `Hello PixelCraft Team! 👋

I'm Aarav Patel

I'm interested in your services.

I'd like to know more about PixelCraft | Creative Studio.

Looking forward to hearing from you!

Thank you.`
  );
});

test('includes pre-selected service cleanly while still excluding mobile number', () => {
  const url = buildWhatsAppUrl({
    fullName: 'Aarav Patel',
    mobileNumber: '9876543210',
    service: 'Website Development',
  });

  const decodedMessage = new URL(url).searchParams.get('text');
  assert.ok(decodedMessage);
  assert.equal(decodedMessage.includes('9876543210'), false);
  assert.equal(
    decodedMessage,
    `Hello PixelCraft Team! 👋

I'm Aarav Patel

I'm interested in your Website Development service.

I'd like to know more about PixelCraft | Creative Studio.

Looking forward to hearing from you!

Thank you.`
  );
});
