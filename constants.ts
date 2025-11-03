import type { Template } from './types';

export const TEMPLATES: Template[] = [
  {
    id: 'minimal-elegant-1',
    name: 'Minimal Elegant',
    style: 'modern',
    previewImage: 'https://picsum.photos/seed/minimal/400/560',
    placeholders: ['couple_names', 'couple_photo_url', 'date', 'venue', 'qr_code'],
  },
  {
    id: 'floral-gold-1',
    name: 'Floral Gold',
    style: 'traditional',
    previewImage: 'https://picsum.photos/seed/floral/400/560',
    placeholders: ['couple_names', 'date', 'venue', 'qr_code', 'thank_you'],
  },
  {
    id: 'photo-qr-1',
    name: 'Full Photo',
    style: 'photo',
    previewImage: 'https://picsum.photos/seed/couplephoto/400/560',
    placeholders: ['couple_names', 'qr_code'],
  },
  {
    id: 'luxury-marble-1',
    name: 'Luxury Marble',
    style: 'premium',
    previewImage: 'https://picsum.photos/seed/marble/400/560',
    placeholders: ['couple_names', 'date', 'qr_code'],
  },
];

export const DUMMY_QR_DATA = JSON.stringify({
  guestId: "XYZ123",
  weddingId: "WED001",
  name: "Aisha & Idris",
  access: "ceremony+reception"
});