import React from 'react';
import type { Props } from './professional/professional.types';
import { useProfessionalLayoutMetrics } from './professional/useProfessionalLayoutMetrics';
import { ClassicLayout } from './professional/layouts/ClassicLayout';
import { ClassicNewLayout } from './professional/layouts/ClassicNewLayout';
import { SpotlightLayout } from './professional/layouts/SpotlightLayout';
import { BannerLayout } from './professional/layouts/BannerLayout';
import { BannerNewLayout } from './professional/layouts/BannerNewLayout';
import { BadgeLayout } from './professional/layouts/BadgeLayout';
import { BadgeNewLayout } from './professional/layouts/BadgeNewLayout';
import { SpotlightNewLayout } from './professional/layouts/SpotlightNewLayout';
import { EnterpriseSplitLayout } from './professional/layouts/EnterpriseSplitLayout';

export function ProfessionalSectionRenderer(props: Props) {
  const metrics = useProfessionalLayoutMetrics(props);
  const { section } = props;

  if (section.templateId === 'classic') {
    return <ClassicLayout {...props} {...metrics} />;
  }

  if (section.templateId === 'classic-new') {
    return <ClassicNewLayout {...props} {...metrics} />;
  }

  if (section.templateId === 'spotlight' && !metrics.inFixedCardSlot) {
    return <SpotlightLayout {...props} {...metrics} />;
  }

  if (section.templateId === 'banner') {
    return <BannerLayout {...props} {...metrics} />;
  }

  if (section.templateId === 'banner-new') {
    return <BannerNewLayout {...props} {...metrics} />;
  }

  if (section.templateId === 'badge') {
    return <BadgeLayout {...props} {...metrics} />;
  }

  if (section.templateId === 'badge-new') {
    return <BadgeNewLayout {...props} {...metrics} />;
  }

  if (section.templateId === 'spotlight-new') {
    return <SpotlightNewLayout {...props} {...metrics} />;
  }

  return <EnterpriseSplitLayout {...props} {...metrics} />;
}
