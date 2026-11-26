import React from 'react';
import type { Props } from './connections/connections.types';
import { useConnectionsLayoutMetrics } from './connections/useConnectionsLayoutMetrics';
import { createConnectionActions } from './connections/connectionActions';
import { MinimalLayout } from './connections/layouts/MinimalLayout';
import { CompactNewLayout } from './connections/layouts/CompactNewLayout';
import { CompactLayout } from './connections/layouts/CompactLayout';
import { EditorialNewLayout } from './connections/layouts/EditorialNewLayout';
import { EditorialLayout } from './connections/layouts/EditorialLayout';
import { SpotlightLayout } from './connections/layouts/SpotlightLayout';
import { BannerNewLayout } from './connections/layouts/BannerNewLayout';
import { BannerLayout } from './connections/layouts/BannerLayout';
import { BadgeLayout } from './connections/layouts/BadgeLayout';
import { ClassicNewLayout } from './connections/layouts/ClassicNewLayout';
import { ClassicLayout } from './connections/layouts/ClassicLayout';

export function ConnectionsSectionRenderer(props: Props) {
  const metrics = useConnectionsLayoutMetrics(props);
  const { fields } = metrics;
  if (!fields.length) return null;

  const actions = createConnectionActions({ onSaveContact: props.onSaveContact, fields, cardMetadata: props.cardMetadata, onShareCard: props.onShareCard, interactiveActions: props.interactiveActions });
  const { section } = props;

  if (section.templateId === "minimal") {
    return <MinimalLayout {...props} {...metrics} {...actions} />;
  }

  if (section.templateId === "compact-new") {
    return <CompactNewLayout {...props} {...metrics} {...actions} />;
  }

  if (section.templateId === "compact") {
    return <CompactLayout {...props} {...metrics} {...actions} />;
  }

  if (section.templateId === "editorial-new") {
    return <EditorialNewLayout {...props} {...metrics} {...actions} />;
  }

  if (section.templateId === "editorial") {
    return <EditorialLayout {...props} {...metrics} {...actions} />;
  }

  if (section.templateId === "spotlight") {
    return <SpotlightLayout {...props} {...metrics} {...actions} />;
  }

  if (section.templateId === "banner-new") {
    return <BannerNewLayout {...props} {...metrics} {...actions} />;
  }

  if (section.templateId === "banner") {
    return <BannerLayout {...props} {...metrics} {...actions} />;
  }

  if (section.templateId === "badge") {
    return <BadgeLayout {...props} {...metrics} {...actions} />;
  }

  if (section.templateId === "classic-new") {
    return <ClassicNewLayout {...props} {...metrics} {...actions} />;
  }

  return <ClassicLayout {...props} {...metrics} {...actions} />;
}
