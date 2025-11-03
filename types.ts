export interface Guest {
  id: string;
  name: string;
  family: string;
  phone: string;
  status: 'Pending' | 'RSVP ✅' | 'Attended' | 'Declined';
  seat: string;
}

export interface Template {
  id: string;
  name: string;
  style: string;
  previewImage: string;
  placeholders: string[];
}

export interface TemplateData {
  coupleNames?: string;
  date?: string;
  venue?: string;
  thankYou?: string;
  couplePhotoUrl?: string;
}