import { isEmail, isPhone } from './connectionPresentation';
import { saveDirectlyToNativeContacts } from '@/utils/nativeContacts';
import { Share, Linking } from 'react-native';
import type { CardDetailField } from '../../cardDetailTemplate';
import { resolveActionUrl } from '../SectionSharedComponents';
import * as Haptics from 'expo-haptics';
import type { Props } from './connections.types';

type ActionProps = Pick<Props, 'onSaveContact' | 'cardMetadata' | 'onShareCard' | 'interactiveActions'> & { fields: CardDetailField[] };

export function createConnectionActions({ onSaveContact, fields, cardMetadata, onShareCard, interactiveActions }: ActionProps) {

  const handleSaveContact = () => {
    if (onSaveContact) {
      onSaveContact();
      return;
    }
    const emailField = fields.find(isEmail)?.value;
    const phoneField = fields.find(isPhone)?.value;
    const websiteField = fields.find(
      (f) => f.id.includes("website") || f.type === "url",
    )?.value;
    const addressField = fields.find(
      (f) => f.id.includes("address") || f.id.includes("location"),
    )?.value;
    const socials: { label?: string; type?: string; url: string }[] = [];
    fields.forEach((f) => {
      if (
        f.value &&
        f.value !== websiteField &&
        (f.type === "url" ||
          f.id.includes("social") ||
          f.id.includes("link") ||
          f.id.includes("github") ||
          f.id.includes("linkedin") ||
          f.id.includes("twitter") ||
          f.id.includes("youtube") ||
          f.id.includes("instagram"))
      ) {
        socials.push({ label: f.title || f.type, type: f.type, url: f.value });
      }
    });

    void saveDirectlyToNativeContacts({
      name: cardMetadata?.name,
      title: cardMetadata?.title,
      company: cardMetadata?.company,
      email: emailField,
      phone: phoneField,
      website: websiteField,
      address: addressField,
      socials,
    });
  };

  const handleShareCard = () => {
    if (onShareCard) {
      onShareCard();
      return;
    }
    const shareMessage = cardMetadata?.name
      ? `Check out ${cardMetadata.name}'s digital business card on VC Pros!`
      : "Check out this digital business card on VC Pros!";
    void Share.share({
      message: shareMessage,
      title: cardMetadata?.name
        ? `${cardMetadata.name} | VC Pros`
        : "VC Pros",
    });
  };

  const interactiveActionUrl = (field: CardDetailField) =>
    interactiveActions === false ? null : resolveActionUrl(field);

  const handlePress = (field: CardDetailField) => {
    const url = interactiveActionUrl(field);
    if (!url) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    Linking.openURL(url).catch(() => {});
  };

  return {
    handleSaveContact,
    handleShareCard,
    interactiveActionUrl,
    handlePress,
  };
}
