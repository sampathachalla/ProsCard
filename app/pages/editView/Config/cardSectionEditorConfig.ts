import type { CardSectionId, DynamicCardFieldType } from '@/pages/cards/types/card.types';
import { CARD_TEXT_LIMITS } from '@/utils/cardTextLayout';
import { type LucideIcon, Briefcase, UserRound, Network, FolderKanban } from 'lucide-react-native';

export const SECTIONS: { id: CardSectionId; label: string }[] = [
  { id: 'identity', label: 'Identity' },
  { id: 'professional', label: 'Professional' },
  { id: 'connections', label: 'Contact & links' },
];

export type IdentityImageField = 'coverPhoto' | 'profilePhoto' | 'logo';

export type ProfessionalNameField = 'prefix' | 'firstName' | 'middleName' | 'lastName' | 'suffix';

export const PROFESSIONAL_NAME_FIELDS: ProfessionalNameField[] = ['prefix', 'firstName', 'middleName', 'lastName', 'suffix'];

export const PROFESSIONAL_NAME_CHARACTER_LIMIT = CARD_TEXT_LIMITS.professionalName;

/** Per-part caps; these match the API's sectionOverrides limits. */
export const PROFESSIONAL_NAME_PART_LIMITS: Record<ProfessionalNameField, number> = {
  prefix: CARD_TEXT_LIMITS.prefix,
  firstName: CARD_TEXT_LIMITS.namePart,
  middleName: CARD_TEXT_LIMITS.namePart,
  lastName: CARD_TEXT_LIMITS.namePart,
  suffix: CARD_TEXT_LIMITS.suffix,
};

export const CARD_TAG_ICONS: Record<string, LucideIcon> = {
  Business: Briefcase,
  Personal: UserRound,
  Networking: Network,
  Portfolio: FolderKanban,
};

export const AVAILABLE_CONNECTION_FIELDS: {
  title: string;
  type: DynamicCardFieldType;
}[] = [
  { title: 'Email', type: 'email' },
  { title: 'Phone', type: 'phone' },
  { title: 'Website', type: 'url' },
  { title: 'Address', type: 'text' },
  { title: 'LinkedIn', type: 'url' },
  { title: 'X (Twitter)', type: 'url' },
  { title: 'GitHub', type: 'url' },
  { title: 'Instagram', type: 'url' },
  { title: 'Facebook', type: 'url' },
  { title: 'WhatsApp', type: 'url' },
  { title: 'YouTube', type: 'url' },
  { title: 'TikTok', type: 'url' },
  { title: 'Portfolio', type: 'url' },
];

export const IDENTITY_IMAGE_OPTIONS: {
  id: IdentityImageField;
  label: string;
  description: string;
  variant: 'banner' | 'avatar' | 'logo';
}[] = [
  {
    id: 'coverPhoto',
    label: 'Cover Photo',
    description: 'Hero image shown at the top of your identity section.',
    variant: 'banner',
  },
  {
    id: 'profilePhoto',
    label: 'Profile Photo',
    description: 'Your headshot or avatar on the card.',
    variant: 'avatar',
  },
  {
    id: 'logo',
    label: 'Company Logo',
    description: 'Company or personal mark displayed on the card.',
    variant: 'logo',
  },
];

export const CONNECTION_ROW_DRAG_STEP = 72;
