import {
  PROFESSIONAL_NAME_FIELDS,
  type ProfessionalNameField,
  PROFESSIONAL_NAME_PART_LIMITS,
  PROFESSIONAL_NAME_CHARACTER_LIMIT,
} from '../Config/cardSectionEditorConfig';
import type { CardSectionFieldId } from '@/pages/cards/types/card.types';
import type { CardSectionEditorProps } from '../types/cardSectionEditor.types';

export function createProfessionalNameBudget(
  getFieldValue: (fieldId: CardSectionFieldId) => string,
  onFieldChange: CardSectionEditorProps['onFieldChange'],
) {
  const professionalNameParts = Object.fromEntries(PROFESSIONAL_NAME_FIELDS.map((fieldId) => [fieldId, getFieldValue(fieldId).trim()])) as Record<
    ProfessionalNameField,
    string
  >;
  const professionalNameCharacterCount = PROFESSIONAL_NAME_FIELDS.map((fieldId) => professionalNameParts[fieldId])
    .filter(Boolean)
    .join(' ').length;
  // One shared budget for the single-line card name. maxLength stays at least
  // as long as the current value so an over-budget name can still be deleted.
  const getProfessionalNamePartLimit = (fieldId: ProfessionalNameField) => {
    const rawValue = getFieldValue(fieldId);
    const otherParts = PROFESSIONAL_NAME_FIELDS.filter((candidate) => candidate !== fieldId)
      .map((candidate) => professionalNameParts[candidate])
      .filter(Boolean);
    const charactersUsedByOtherParts = otherParts.join(' ').length;
    const separatorLength = otherParts.length > 0 ? 1 : 0;
    const budgetForField = Math.min(
      PROFESSIONAL_NAME_PART_LIMITS[fieldId],
      Math.max(0, PROFESSIONAL_NAME_CHARACTER_LIMIT - charactersUsedByOtherParts - separatorLength),
    );
    const extraCharacters = Math.max(0, budgetForField - rawValue.trim().length);
    return rawValue.length + extraCharacters;
  };
  const changeProfessionalNamePart = (fieldId: ProfessionalNameField, value: string) => {
    onFieldChange(fieldId, value.slice(0, getProfessionalNamePartLimit(fieldId)));
  };
  const professionalNameCountLabel = `${professionalNameCharacterCount}/${PROFESSIONAL_NAME_CHARACTER_LIMIT}`;

  return {
    professionalNameParts,
    professionalNameCharacterCount,
    getProfessionalNamePartLimit,
    changeProfessionalNamePart,
    professionalNameCountLabel,
  };
}
