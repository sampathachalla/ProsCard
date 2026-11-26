import type { CardContactFields } from '@/pages/scanner/types/scanner.types';
import { type LucideIcon, User, Briefcase, Phone, Mail, Globe, MapPin, Notebook } from 'lucide-react-native';
import { CONTACT_TEXT_LIMITS, fitCardText } from '@/utils/cardTextLayout';
import type { Contact } from '@/pages/contacts/types/contact.types';

export type ContactFieldKey = keyof CardContactFields;

export type ContactFormValues = Record<ContactFieldKey, string>;

export type ReviewNotice = { tone: 'success' | 'warning'; text: string };

type FieldConfig = {
  key: ContactFieldKey;
  label: string;
  placeholder: string;
  keyboardType?: 'email-address' | 'phone-pad' | 'url';
  multiline?: boolean;
  icon: LucideIcon;
  maxLength: number;
};

export const FIELDS: FieldConfig[] = [
  { key: 'name', label: 'Full Name', placeholder: 'Name', icon: User, maxLength: CONTACT_TEXT_LIMITS.name },
  { key: 'title', label: 'Job Title', placeholder: 'Title', icon: Briefcase, maxLength: CONTACT_TEXT_LIMITS.title },
  { key: 'company', label: 'Company', placeholder: 'Company', icon: Briefcase, maxLength: CONTACT_TEXT_LIMITS.company },
  { key: 'phone', label: 'Phone', placeholder: 'Phone number', keyboardType: 'phone-pad', icon: Phone, maxLength: CONTACT_TEXT_LIMITS.phone },
  { key: 'secondaryPhone', label: 'Secondary Phone', placeholder: 'Second phone number', keyboardType: 'phone-pad', icon: Phone, maxLength: CONTACT_TEXT_LIMITS.phone },
  { key: 'email', label: 'Email', placeholder: 'Email address', keyboardType: 'email-address', icon: Mail, maxLength: CONTACT_TEXT_LIMITS.email },
  { key: 'website', label: 'Website', placeholder: 'website.com', keyboardType: 'url', icon: Globe, maxLength: CONTACT_TEXT_LIMITS.website },
  { key: 'address', label: 'Address', placeholder: 'Street address', multiline: true, icon: MapPin, maxLength: CONTACT_TEXT_LIMITS.address },
  { key: 'notes', label: 'Notes', placeholder: 'Add note', multiline: true, icon: Notebook, maxLength: CONTACT_TEXT_LIMITS.notes },
];

export const CONTACT_FIELD_LIMITS = Object.fromEntries(FIELDS.map(({ key, maxLength }) => [key, maxLength])) as Record<ContactFieldKey, number>;

export const EMPTY_CONTACT_FORM: ContactFormValues = {
  name: '',
  title: '',
  company: '',
  phone: '',
  secondaryPhone: '',
  email: '',
  website: '',
  address: '',
  notes: '',
};

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const AUTOFILL_NOTICE: ReviewNotice = {
  tone: 'success',
  text: 'Details filled from business card. Check them before saving.',
};

export function fitContactForm(values: ContactFormValues): ContactFormValues {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [
      key,
      value.slice(0, CONTACT_FIELD_LIMITS[key as ContactFieldKey]),
    ]),
  ) as ContactFormValues;
}

/** Notes belong to the user, so a card reading never fills them. */
const AUTOFILL_KEYS = FIELDS.map(({ key }) => key).filter((key) => key !== 'notes');

/** Fills only the empty fields from a card reading; returns the new values and which keys were filled. */
export function fillEmptyFields(current: ContactFormValues, fields: CardContactFields) {
  const filled = AUTOFILL_KEYS.filter((key) => fields[key]?.trim() && !current[key].trim());
  const values = {
    ...current,
    ...Object.fromEntries(filled.map((key) => [key, fitCardText(fields[key], CONTACT_FIELD_LIMITS[key])])),
  } as ContactFormValues;
  return { values, filled };
}

const normalizedText = (value: string | undefined) => (value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');

const normalizedPhone = (value: string | undefined) => (value ?? '').replace(/\D/g, '');

export function findDuplicateContact(
  contacts: Contact[],
  values: Pick<ContactFormValues, 'name' | 'company' | 'phone' | 'secondaryPhone' | 'email'>,
  excludedContactId?: string,
): Contact | undefined {
  const email = normalizedText(values.email);
  const phone = normalizedPhone(values.phone);
  const secondaryPhone = normalizedPhone(values.secondaryPhone);
  const name = normalizedText(values.name);
  const company = normalizedText(values.company);
  return contacts.find((contact) => {
    if (contact.id === excludedContactId) return false;
    if (email && email === normalizedText(contact.email)) return true;
    const contactPhones = [normalizedPhone(contact.phone), normalizedPhone(contact.secondaryPhone)];
    if (phone.length >= 7 && contactPhones.includes(phone)) return true;
    if (secondaryPhone.length >= 7 && contactPhones.includes(secondaryPhone)) return true;
    return Boolean(name && company && name === normalizedText(contact.name) && company === normalizedText(contact.company));
  });
}

// Generates consistent warm avatar tone based on name
export function getAvatarBgColor(name: string): string {
  const tones = ['#007AFF', '#5856D6', '#34C759', '#FF9500', '#AF52DE', '#00C7BE', '#32ADE6', '#64748b'];
  if (!name.trim()) return '#8E8E93';
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  const index = Math.abs(hash) % tones.length;
  return tones[index];
}
