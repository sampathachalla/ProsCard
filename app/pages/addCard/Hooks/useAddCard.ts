// pages/addCard/Hooks/useAddCard.ts
import { normalizeTitleKey } from '@/utils/normalizeTitleKey';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import * as Haptics from 'expo-haptics';
import {
  resolveConnectionsLayoutId,
  resolveIdentityLayoutId,
  resolveProfessionalLayoutId,
  type BusinessCard,
  type CardLayoutId,
  type CardSectionFieldId,
  type CardSectionId,
  type CardVisualTheme,
  type DynamicCardField,
  type SavedSectionTheme,
} from '@/pages/cards/types/card.types';
import { useProfileSnapshot } from '@/pages/profile/Hooks/useProfileSnapshot';
import { useCardTagDesignPreference } from '@/pages/profile/Hooks/useCardTagDesignPreference';
import { useLogoThemePreference } from '@/pages/profile/Hooks/useLogoThemePreference';
import type { LogoPalette } from '@/services/api/types';
import { buildDynamicTagThemes, themeFromSavedSectionTheme } from '@/utils/cardThemeColor';
import { buildAddCardDraft, buildAddCardDraftForEditor, buildAddCardDraftFromCard, createCard } from '../Services/addCardService';
import type { AddCardTextFieldId, ContactOption } from '../types/addCard.types';
import { splitName } from '../Utils/addCardName';
import { validateAddCard } from '../Utils/validateAddCard';
import {
  applyCardTagDesign,
  type CardTag,
  getCardTagDesignPreset,
  isCardTag,
} from '../Config/cardTagDesignPresets';
import { getCachedLogoPalette } from '@/pages/profile/Services/mediaService';
import { saveProfile } from '@/pages/profile/Services/profileService';
import { applyAccountFieldToCard, applyCardFieldToProfile, type AccountScopedCardField } from '../Utils/accountFieldScope';
import { getCards, saveCard as saveExistingCard } from '@/pages/cards/Services/cardsService';
import { withAutomaticCardName } from '@/pages/cards/Utils/cardDisplayName';

/** Applies one theme to every card section so the whole card matches. */
function withThemeEverywhere(card: BusinessCard, theme: CardVisualTheme): BusinessCard {
  const copy = () => ({ ...theme, gradient: [...theme.gradient] as [string, string] });
  return {
    ...card,
    gradient: [theme.gradient[0], theme.gradient[1]],
    cardTheme: copy(),
    sectionThemes: { identity: copy(), professional: copy(), connections: copy() },
  };
}

type UseAddCardOptions = {
  cardId?: string;
  creationSession?: string;
};

export function useAddCard(options: UseAddCardOptions = {}) {
  const { profile } = useProfileSnapshot();
  const { enabled: logoThemesEnabled } = useLogoThemePreference();
  const { enabled: tagDesignEnabled } = useCardTagDesignPreference();
  const isEditMode = Boolean(options.cardId);
  // The name field shows the automatic name ("Personal", "Personal 2") right away, not only after saving.
  const [draft, setDraft] = useState<BusinessCard>(() =>
    withAutomaticCardName(buildAddCardDraftForEditor(profile, options.cardId), getCards()),
  );
  const initialSnapshot = useRef(JSON.stringify(draft));
  const [isSaving, setIsSaving] = useState(false);
  const [isUpdatingAccount, setIsUpdatingAccount] = useState(false);
  const hasChanges = JSON.stringify(draft) !== initialSnapshot.current;

  const setOverride = useCallback((field: CardSectionFieldId, value: string) => {
    setDraft((prev) => ({ ...prev, sectionOverrides: { ...prev.sectionOverrides, [field]: value } }));
  }, []);

  const applyCardTag = useCallback((tag: string) => {
    if (!isCardTag(tag)) {
      setOverride('cardTag', tag);
      return;
    }
    setDraft((prev) => {
      const hydrated = buildAddCardDraftFromCard(prev, profile);
      const tagged = tagDesignEnabled
        ? applyCardTagDesign(hydrated, tag, {
          logoThemesEnabled,
          logoPalette: hydrated.sectionOverrides?.logo ? getCachedLogoPalette(hydrated.sectionOverrides.logo) : undefined,
        })
        : { ...hydrated, sectionOverrides: { ...hydrated.sectionOverrides, cardTag: tag } };
      // A name the user typed stays; an automatic one is redone for the new tag ("Networking 2").
      return withAutomaticCardName(tagged, getCards());
    });
  }, [logoThemesEnabled, profile, setOverride, tagDesignEnabled]);

  const applyLogoThemes = useCallback((palette: LogoPalette) => {
    if (!logoThemesEnabled) {
      setDraft((prev) => {
        const withBackdrop = {
          ...prev,
          sectionOverrides: { ...prev.sectionOverrides, logoBackdrop: palette.logoBackground ?? palette.suggestedSurface },
        };
        if (!tagDesignEnabled) return withBackdrop;
        const currentTag = prev.sectionOverrides?.cardTag;
        const activeTag = currentTag && isCardTag(currentTag) ? currentTag : 'Business';
        const preset = getCardTagDesignPreset(activeTag);
        return withThemeEverywhere({
          ...withBackdrop,
          sectionLayouts: { ...preset.layouts },
          customThemes: (prev.customThemes ?? []).filter((item) => !item.id.startsWith('logo-tag-')),
        }, preset.theme);
      });
      return;
    }
    const dynamicTagThemes = buildDynamicTagThemes(palette);
    const savedCustomThemes: SavedSectionTheme[] = (
      Object.keys(dynamicTagThemes) as CardTag[]
    ).map((tagKey) => {
      const t = dynamicTagThemes[tagKey];
      return {
        id: `logo-tag-${tagKey.toLowerCase()}`,
        name: t.customThemeName || `Brand ${tagKey}`,
        gradient: [...t.gradient],
        paletteTier: 3,
        paletteColors: t.paletteColors ? [...t.paletteColors] : [t.gradient[0], t.surfaceColor, t.gradient[1]],
      };
    });

    setDraft((prev) => {
      const currentTag = prev.sectionOverrides?.cardTag;
      const activeTag = currentTag && isCardTag(currentTag) ? currentTag : 'Business';
      const activeDynamicTheme = dynamicTagThemes[activeTag] || dynamicTagThemes.Business;

      return withThemeEverywhere(
        {
          ...prev,
          sectionOverrides: { ...prev.sectionOverrides, logoBackdrop: palette.logoBackground ?? palette.suggestedSurface },
          customThemes: [
            ...savedCustomThemes,
            ...(prev.customThemes ?? []).filter((item) => !item.id.startsWith('logo-tag-')),
          ],
        },
        activeDynamicTheme,
      );
    });
  }, [logoThemesEnabled, tagDesignEnabled]);

  const setTextField = useCallback((field: AddCardTextFieldId, value: string) => {
    setDraft((prev) => {
      if (field === 'name') {
        return { ...prev, name: value, sectionOverrides: { ...prev.sectionOverrides, preferredName: value, ...splitName(value) } };
      }
      return {
        ...prev,
        ...(field === 'title' ? { title: value } : {}),
        ...(field === 'company' ? { company: value } : {}),
        sectionOverrides: { ...prev.sectionOverrides, [field]: value },
      };
    });
  }, []);

  const setDisplayName = useCallback((value: string) => {
    setDraft((prev) => ({
      ...prev,
      displayName: value,
      displayNameCustomized: Boolean(value.trim()),
      sectionOverrides: {
        ...prev.sectionOverrides,
        displayName: value,
        displayNameCustomized: value.trim() ? 'true' : 'false',
      },
    }));
  }, []);

  const saveFieldsToAccount = useCallback(async (
    changes: Array<{ field: AccountScopedCardField; value: string }>,
  ) => {
    if (isUpdatingAccount) return false;
    setIsUpdatingAccount(true);
    try {
      const updatedProfile = changes.reduce(
        (current, change) => applyCardFieldToProfile(current, change.field, change.value),
        profile,
      );
      await saveProfile(updatedProfile);
      const failedCardNames: string[] = [];
      for (const existingCard of [...getCards()]) {
        const updatedCard = changes.reduce(
          (current, change) => applyAccountFieldToCard(current, change.field, change.value),
          existingCard,
        );
        try {
          await saveExistingCard(updatedCard);
        } catch {
          failedCardNames.push(existingCard.displayName?.trim() || existingCard.name || 'Untitled card');
        }
      }
      if (failedCardNames.length) {
        Alert.alert(
          'Some cards were not updated',
          `The account was updated, but these cards could not be synchronized: ${failedCardNames.join(', ')}. Please try again.`,
        );
        return false;
      }
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      return true;
    } catch (error) {
      Alert.alert(
        'Account update failed',
        error instanceof Error ? error.message : 'This card still has the change, but the account default could not be updated.',
      );
      return false;
    } finally {
      setIsUpdatingAccount(false);
    }
  }, [isUpdatingAccount, profile]);

  const saveFieldToAccount = useCallback(
    (field: AccountScopedCardField, value: string) => saveFieldsToAccount([{ field, value }]),
    [saveFieldsToAccount],
  );

  const setContactValue = useCallback((id: string, value: string) => {
    setDraft((prev) => ({
      ...prev,
      connectionFields: prev.connectionFields.map((field) => (field.id === id ? { ...field, value } : field)),
    }));
  }, []);

  /** Adds an empty contact row (or reuses the existing one for that kind) and returns its id. */
  const addContact = useCallback((option: ContactOption, primaryId?: string) => {
    const id = primaryId ?? `${normalizeTitleKey(option.title) || 'custom'}-${Date.now()}`;
    setDraft((prev) => {
      if (prev.connectionFields.some((field) => field.id === id)) return prev;
      const field: DynamicCardField = { id, title: option.title, type: option.type, value: '' };
      return { ...prev, connectionFields: [...prev.connectionFields, field] };
    });
    return id;
  }, []);

  const removeContact = useCallback((id: string) => {
    setDraft((prev) => ({ ...prev, connectionFields: prev.connectionFields.filter((field) => field.id !== id) }));
  }, []);

  const setLayout = useCallback((section: CardSectionId, layout: CardLayoutId) => {
    const resolved =
      section === 'identity'
        ? resolveIdentityLayoutId(layout)
        : section === 'professional'
          ? resolveProfessionalLayoutId(layout)
          : resolveConnectionsLayoutId(layout);
    setDraft((prev) => ({ ...prev, sectionLayouts: { ...prev.sectionLayouts, [section]: resolved } }));
  }, []);

  const setTheme = useCallback((theme: CardVisualTheme) => {
    setDraft((prev) => withThemeEverywhere(prev, theme));
  }, []);

  const saveCustomTheme = useCallback((entry: SavedSectionTheme) => {
    setDraft((prev) =>
      withThemeEverywhere(
        { ...prev, customThemes: [entry, ...(prev.customThemes ?? []).filter((item) => item.id !== entry.id)] },
        themeFromSavedSectionTheme(entry, prev.cardTheme.fontStyle),
      ),
    );
  }, []);

  const reset = useCallback(() => {
    const next = isEditMode
      ? buildAddCardDraftForEditor(profile, options.cardId)
      : buildAddCardDraft(profile);
    initialSnapshot.current = JSON.stringify(next);
    setDraft(next);
  }, [isEditMode, options.cardId, profile]);

  // A new creation session starts an empty form. Later profile updates (a background refresh, or
  // "Account & this card") must not clear what the user has entered, so only the session id counts here.
  const lastCreationSession = useRef(options.creationSession);
  useEffect(() => {
    if (!options.creationSession || isEditMode || options.creationSession === lastCreationSession.current) return;
    lastCreationSession.current = options.creationSession;
    const next = buildAddCardDraft(profile);
    initialSnapshot.current = JSON.stringify(next);
    setDraft(next);
  }, [isEditMode, options.creationSession, profile]);

  // The profile can load after the editor. Reapply account fallbacks until the user starts typing.
  const hasChangesRef = useRef(hasChanges);
  hasChangesRef.current = hasChanges;
  useEffect(() => {
    if (!hasChangesRef.current) reset();
  }, [reset]);

  /** Validates for preview/save. Returns false and explains what is missing when invalid. */
  const checkReady = useCallback(() => {
    const problem = validateAddCard(draft);
    if (!problem) return true;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
    Alert.alert(problem.title, problem.message);
    return false;
  }, [draft]);

  const save = useCallback(async () => {
    if (isSaving || !checkReady()) return null;
    setIsSaving(true);
    try {
      const saved = await createCard(draft);
      if (isEditMode) {
        // The editor stays open, so the saved card becomes the new baseline. This also adopts the
        // uploaded media URLs; anything typed while the save was running is left in place.
        const savedDraft = withAutomaticCardName(buildAddCardDraftFromCard(saved, profile), getCards());
        initialSnapshot.current = JSON.stringify(savedDraft);
        setDraft((current) => (current === draft ? savedDraft : current));
      }
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      return saved;
    } catch (error) {
      Alert.alert(
        'Save failed',
        error instanceof Error ? error.message : isEditMode ? 'Could not save this card.' : 'Could not create this card.',
      );
      return null;
    } finally {
      setIsSaving(false);
    }
  }, [checkReady, draft, isEditMode, isSaving, profile]);

  return {
    draft,
    profile,
    hasChanges,
    isEditMode,
    isSaving,
    isUpdatingAccount,
    setOverride,
    applyCardTag,
    setTextField,
    setDisplayName,
    saveFieldToAccount,
    saveFieldsToAccount,
    setContactValue,
    addContact,
    removeContact,
    setLayout,
    setTheme,
    applyLogoThemes,
    saveCustomTheme,
    save,
    reset,
  };
}
