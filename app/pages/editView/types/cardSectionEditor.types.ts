import type { Dispatch, ReactElement, SetStateAction } from 'react';
import type { CardDetailSection } from '@/pages/cards/Templates/cardDetailTemplate';
import type { EditHomeTab } from '@/common/ui/EditHomeBar';
import type {
  CardSectionId,
  DynamicCardField,
  CardSectionFieldId,
  CardLayoutId,
  CardVisualTheme,
  SavedSectionTheme,
} from '@/pages/cards/types/card.types';
import type { EditableCard } from './editView.types';
import type { Profile } from '@/pages/profile/types/profile.types';
import type { IdentityImageField } from '../Config/cardSectionEditorConfig';
import type { createProfessionalNameBudget } from '../Utils/professionalNameBudget';
import type { useConnectionFieldEditor } from '../Hooks/useConnectionFieldEditor';

export type CardSectionEditorProps = {
  activeEditTab: EditHomeTab;
  activeSection: CardSectionId;
  card: EditableCard;
  cardTagRequired?: boolean;
  cardTagRequiredError?: boolean;
  editBarCollapsed?: boolean;
  /** Single scroll form (add/edit wireframe) instead of bottom-sheet sections. */
  formLayout?: boolean;
  /** Wireframe step 1 = details; step 2 = layout, theme and preview. */
  formStep?: 1 | 2;
  fullOpen?: boolean;
  profile: Profile;
  onActiveSectionChange: (section: CardSectionId) => void;
  onConnectionScopeDecision?: (field: DynamicCardField, scope: 'card' | 'account') => void;
  onConnectionsChange: (fields: DynamicCardField[]) => void;
  onFieldChange: (field: CardSectionFieldId, value: string) => void;
  onLayoutChange: (section: CardSectionId, template: CardLayoutId) => void;
  onOpenPreview?: () => void;
  onThemeChange: (section: CardSectionId, theme: CardVisualTheme) => void;
  onSaveCustomTheme: (section: CardSectionId, entry: SavedSectionTheme) => void;
  onCloseStyling: () => void;
  onOpenStyling: () => void;
  onProfessionalFieldFocus?: () => void;
  showSectionNavigation?: boolean;
  stylingOpen: boolean;
};

export type EditorContentProps = Omit<CardSectionEditorProps, 'cardTagRequired' | 'cardTagRequiredError' | 'editBarCollapsed' | 'formLayout' | 'formStep' | 'fullOpen'>
  & Required<Pick<CardSectionEditorProps, 'cardTagRequired' | 'cardTagRequiredError' | 'editBarCollapsed' | 'formLayout' | 'formStep' | 'fullOpen'>>
  & ReturnType<typeof createProfessionalNameBudget>
  & ReturnType<typeof useConnectionFieldEditor>
  & {
    selectedIdentityImage: IdentityImageField | null;
    setSelectedIdentityImage: Dispatch<SetStateAction<IdentityImageField | null>>;
    cardTagMenuOpen: boolean;
    setCardTagMenuOpen: Dispatch<SetStateAction<boolean>>;
    formThemeOpen: boolean;
    setFormThemeOpen: Dispatch<SetStateAction<boolean>>;
    section: CardDetailSection;
    sections: CardDetailSection[];
    getFieldValue: (fieldId: CardSectionFieldId) => string;
    taglineValue: string;
    bioValue: string;
    bioEnabled: boolean;
    accreditationValue: string;
    cardTagValue: string;
    bioVal: string;
    cardTagSelector: ReactElement;
    connectionsContent: ReactElement;
    windowHeight: number;
    taglineCharacterLimit: number;
    accreditationCharacterLimit: number;
  };
