import type { CardDetailField } from '../../cardDetailTemplate';
import type { ConnectionPresentation } from './connections.types';
import { formatDisplayValue } from '../SectionSharedComponents';
import { CONTACT_TEXT_LIMITS, fitCardText } from '@/utils/cardTextLayout';
import React from 'react';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { getSocialMediaIconName } from '@/common/ui/SocialMediaIcon';

const SOCIAL_NAMES: Record<string, string> = {
  facebook: "Facebook",
  github: "GitHub",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  whatsapp: "WhatsApp",
  x: "X",
  youtube: "YouTube",
  bluesky: "Bluesky",
  discord: "Discord",
  pinterest: "Pinterest",
  reddit: "Reddit",
  snapchat: "Snapchat",
  telegram: "Telegram",
  threads: "Threads",
};

export function isEmail(field: CardDetailField) {
  return field.type === "email" || field.id.toLowerCase().includes("email");
}

export function isPhone(field: CardDetailField) {
  const id = field.id.toLowerCase();
  return (
    field.type === "phone" || id.includes("phone") || id.includes("mobile")
  );
}

export function getConnectionLabel(field: CardDetailField): string {
  const id = field.id.toLowerCase();
  const socialName = Object.entries(SOCIAL_NAMES).find(([key]) =>
    id.includes(key),
  )?.[1];
  if (socialName) return socialName;
  if (isEmail(field)) return field.title || "Email";
  if (isPhone(field)) {
    if (
      field.title &&
      field.title.toLowerCase() !== "phone" &&
      field.title.toLowerCase() !== "mobile"
    ) {
      return field.title;
    }
    return "Number";
  }
  if (id.includes("address") || id.includes("location")) return field.title || "Address";
  if (id.includes("portfolio")) return field.title || "Portfolio";
  if (id.includes("website") || field.type === "url") return field.title || "Website";
  return field.title || "Link";
}

export function getConnectionPresentation(
  field: CardDetailField,
  showEmpty: boolean,
): ConnectionPresentation {
  const rawValue = formatDisplayValue(field) || (showEmpty ? "Not added" : "");
  const valueLimit = isEmail(field)
    ? CONTACT_TEXT_LIMITS.email
    : isPhone(field)
      ? CONTACT_TEXT_LIMITS.phone
      : field.id.toLowerCase().includes("address") || field.id.toLowerCase().includes("location")
        ? CONTACT_TEXT_LIMITS.address
        : CONTACT_TEXT_LIMITS.website;
  return {
    label: fitCardText(getConnectionLabel(field), 24),
    value: fitCardText(rawValue, valueLimit),
  };
}

type FontAwesome6Name = React.ComponentProps<typeof FontAwesome6>["name"];

export function getConnectionIconName(field: CardDetailField): FontAwesome6Name {
  const id = field.id.toLowerCase();
  const socialIcon = getSocialMediaIconName(`${id} ${field.title}`);
  if (socialIcon) return socialIcon;
  if (isEmail(field)) return "envelope";
  if (isPhone(field)) return "phone";
  if (id.includes("address") || id.includes("location")) return "location-dot";
  if (id.includes("portfolio")) return "briefcase";
  if (id.includes("website") || field.type === "url") return "globe";
  return "link";
}

export function getChannelGradient(
  field: CardDetailField,
  defaultColor: string,
): [string, string] {
  const id = field.id.toLowerCase();
  if (isPhone(field)) return ["#22c55e", "#16a34a"];
  if (isEmail(field)) return ["#38bdf8", "#2563eb"];
  if (id.includes("whatsapp")) return ["#25d366", "#128c7e"];
  if (id.includes("linkedin")) return ["#0ea5e9", "#0284c7"];
  if (id.includes("instagram")) return ["#f43f5e", "#be185d"];
  if (id.includes("youtube")) return ["#ef4444", "#dc2626"];
  if (id === "x" || id.includes("twitter")) return ["#334155", "#0f172a"];
  if (id.includes("github")) return ["#1e293b", "#0f172a"];
  if (id.includes("facebook")) return ["#3b82f6", "#1d4ed8"];
  if (id.includes("tiktok")) return ["#1f2937", "#111827"];
  if (id.includes("address") || id.includes("location")) return ["#f59e0b", "#d97706"];
  if (id.includes("portfolio") || id.includes("website") || field.type === "url")
    return ["#8b5cf6", "#6366f1"];
  return [defaultColor, defaultColor];
}
