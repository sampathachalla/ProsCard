import { useWindowDimensions, View, ScrollView, Pressable } from 'react-native';
import { useMemo, useState } from 'react';
import { createCardDetailTemplate } from '@/pages/cards/Templates/cardDetailTemplate';
import {
  getResponsiveTaglineLimit,
  getResponsiveAccreditationLimit,
  fitTaglineToViewport,
  fitAccreditationsToViewport,
} from '@/utils/cardTextLayout';
import { type IdentityImageField, SECTIONS } from '../Config/cardSectionEditorConfig';
import { type CardSectionFieldId, resolveLayoutStyle, type CardSectionId, resolveIdentityTemplateId } from '@/pages/cards/types/card.types';
import { EditorPresentationCrossfade } from '@/common/ui/editor/EditorPresentationCrossfade';
import { CardStylingCustomizer } from './CardThemeCustomizer';
import { Text } from '@/common/ui/Text';
import { EditorSectionLabel } from '@/common/ui/editor/EditorSectionLabel';
import { LayoutTemplatePicker } from './LayoutTemplatePicker';
import type { CardSectionEditorProps } from '../types/cardSectionEditor.types';
import { useConnectionFieldEditor } from '../Hooks/useConnectionFieldEditor';
import { createProfessionalNameBudget } from '../Utils/professionalNameBudget';
import { CardTagSelector, CompactIdentityContent, IdentityContent } from './cardSectionEditor/IdentityContentZone';
import { CompactProfessionalContent, ProfessionalContent } from './cardSectionEditor/ProfessionalContentZone';
import { BioContent } from './cardSectionEditor/BioContentZone';
import { ConnectionsContent } from './cardSectionEditor/ConnectionsContentZone';
import { WireframeFormEditor } from './cardSectionEditor/WireframeFormEditor';

export function CardSectionEditor(props: CardSectionEditorProps) {
  const {
    activeEditTab,
    activeSection,
    card,
    cardTagRequired = false,
    cardTagRequiredError = false,
    editBarCollapsed = false,
    formLayout = false,
    formStep = 1,
    fullOpen = false,
    onActiveSectionChange,
    onConnectionScopeDecision,
    onConnectionsChange,
    onFieldChange,
    onLayoutChange,
    onThemeChange,
    onSaveCustomTheme,
    onCloseStyling,
    onProfessionalFieldFocus,
    profile,
    showSectionNavigation = true,
    stylingOpen,
  } = props;
  const { height: windowHeight, width } = useWindowDimensions();
  const sections = useMemo(() => createCardDetailTemplate(card, profile), [card, profile]);
  // Falls back to the first section if the active one no longer exists.
  const section = sections.find((item) => item.id === activeSection) ?? sections[0]!;
  const editorPaneWidth = Math.min(720, Math.max(260, width - 40));
  const taglineCharacterLimit = getResponsiveTaglineLimit(width);
  const accreditationCharacterLimit = getResponsiveAccreditationLimit(width);
  const [selectedIdentityImage, setSelectedIdentityImage] = useState<IdentityImageField | null>(null);
  const connectionEditor = useConnectionFieldEditor({ card, section, profile, onConnectionsChange, onConnectionScopeDecision });
  const [cardTagMenuOpen, setCardTagMenuOpen] = useState(false);
  const [formThemeOpen, setFormThemeOpen] = useState(false);
  const resolvedValues = Object.fromEntries(section.fields.map((field) => [field.id, field.value]));
  const getFieldValue = (fieldId: CardSectionFieldId) => card.sectionOverrides[fieldId] ?? resolvedValues[fieldId] ?? '';
  const taglineValue = fitTaglineToViewport(getFieldValue('tagline'), width);
  const bioValue = card.sectionOverrides.bio ?? profile.shortBio ?? '';
  const bioEnabled = getFieldValue('bioEnabled') === 'true';
  const accreditationValue = fitAccreditationsToViewport(getFieldValue('accreditations'), width);
  const cardTagValue = getFieldValue('cardTag');
  const nameBudget = createProfessionalNameBudget(getFieldValue, onFieldChange);
  const cardTagSelector = (
    <CardTagSelector
      cardTagRequired={cardTagRequired}
      cardTagRequiredError={cardTagRequiredError}
      cardTagValue={cardTagValue}
      onFieldChange={onFieldChange}
    />
  );
  const identityFields = { cardTagSelector, getFieldValue, onFieldChange };
  const compactIdentityContent = (
    <CompactIdentityContent
      {...identityFields}
      selectedIdentityImage={selectedIdentityImage}
      setSelectedIdentityImage={setSelectedIdentityImage}
      editBarCollapsed={editBarCollapsed}
    />
  );
  const identityContent = <IdentityContent {...identityFields} />;
  const professionalFields = {
    ...nameBudget,
    getFieldValue,
    onFieldChange,
    onProfessionalFieldFocus,
    accreditationCharacterLimit,
    accreditationValue,
    bioEnabled,
    bioValue,
  };
  const compactProfessionalContent = <CompactProfessionalContent {...professionalFields} />;
  const professionalContent = (
    <ProfessionalContent {...professionalFields} taglineCharacterLimit={taglineCharacterLimit} taglineValue={taglineValue} />
  );

  // 3. BIO CONTENT ZONE
  const bioVal = getFieldValue('bio');
  const bioContent = (
    <BioContent
      taglineCharacterLimit={taglineCharacterLimit}
      fullOpen={fullOpen}
      taglineValue={taglineValue}
      onFieldChange={onFieldChange}
      windowHeight={windowHeight}
      editBarCollapsed={editBarCollapsed}
      bioVal={bioVal}
    />
  );
  const connectionsContent = (
    <ConnectionsContent {...connectionEditor} profile={profile} card={card} onConnectionsChange={onConnectionsChange} />
  );

  const activeContent =
    activeSection === 'identity' ? (
      <EditorPresentationCrossfade
        compact={compactIdentityContent}
        expanded={identityContent}
        compactHeight={selectedIdentityImage ? 470 : editBarCollapsed ? 560 : 480}
        expandedHeight={1280}
      />
    ) : activeSection === 'professional' ? (
      <EditorPresentationCrossfade
        compact={compactProfessionalContent}
        expanded={professionalContent}
        compactHeight={editBarCollapsed ? 370 : 300}
        expandedHeight={780}
      />
    ) : (
      connectionsContent
    );
  const wireframeForm = (
    <WireframeFormEditor
      {...props}
      formLayout={formLayout}
      formStep={formStep}
      sections={sections}
      section={section}
      formThemeOpen={formThemeOpen}
      setFormThemeOpen={setFormThemeOpen}
      cardTagMenuOpen={cardTagMenuOpen}
      setCardTagMenuOpen={setCardTagMenuOpen}
      cardTagValue={cardTagValue}
      cardTagSelector={cardTagSelector}
      setSelectedIdentityImage={setSelectedIdentityImage}
      getFieldValue={getFieldValue}
      selectedIdentityImage={selectedIdentityImage}
      accreditationCharacterLimit={accreditationCharacterLimit}
      accreditationValue={accreditationValue}
      taglineCharacterLimit={taglineCharacterLimit}
      taglineValue={taglineValue}
      bioEnabled={bioEnabled}
      bioVal={bioVal}
      connectionsContent={connectionsContent}
    />
  );
  const editZone = (
    <View style={{ width: editorPaneWidth, maxWidth: '100%', alignSelf: 'center' }}>
      {stylingOpen || activeEditTab === 'styling' ? (
        <View>
          <CardStylingCustomizer
            activeTemplateId={resolveLayoutStyle(card.sectionLayouts[activeSection], activeSection)}
            backLabel={`Back to ${activeEditTab === 'layout' ? 'Layout' : 'Content'}`}
            customThemes={card.customThemes ?? []}
            editBarCollapsed={editBarCollapsed}
            embedded={activeEditTab === 'styling'}
            fullOpen={fullOpen}
            logoUrl={card.sectionOverrides?.logo}
            onBack={onCloseStyling}
            sectionId={activeSection}
            theme={card.sectionThemes[activeSection]}
            onChange={(theme) => {
              (Object.keys(card.sectionThemes) as CardSectionId[]).forEach((sectionId) => {
                onThemeChange(sectionId, {
                  ...theme,
                  gradient: [...theme.gradient],
                  paletteColors: theme.paletteColors ? [...theme.paletteColors] : undefined,
                });
              });
            }}
            onSaveCustomTheme={(entry) => onSaveCustomTheme(activeSection, entry)}
          />
        </View>
      ) : (
        <View>
          {activeEditTab === 'layout' ? (
            <>
              <EditorPresentationCrossfade
                compactHeight={48}
                expandedHeight={48}
                compact={
                  <View>
                    <Text className="min-w-0 flex-1 text-xs font-bold uppercase tracking-wider text-textMuted dark:text-dark-textMuted">
                      Choose a design layout
                    </Text>
                  </View>
                }
                expanded={<EditorSectionLabel title="Choose a design layout" />}
              />
              <LayoutTemplatePicker
                key={activeSection === 'identity' ? `identity-${resolveIdentityTemplateId(section.templateId)}` : activeSection}
                editBarCollapsed={editBarCollapsed}
                showHeader={false}
                section={activeSection}
                selectedTemplateId={section.templateId}
                theme={card.sectionThemes[activeSection]}
                onSelect={(templateId) => onLayoutChange(activeSection, templateId)}
                fullOpen={fullOpen}
              />
            </>
          ) : (
            <View>{activeContent}</View>
          )}
        </View>
      )}
    </View>
  );

  if (formLayout && wireframeForm) {
    return <View>{wireframeForm}</View>;
  }

  return (
    <View>
      {showSectionNavigation ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          {SECTIONS.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => onActiveSectionChange(item.id)}
              className={`mr-2 rounded-full px-4 py-2 ${activeSection === item.id ? 'bg-primary dark:bg-dark-primary' : 'bg-card dark:bg-dark-card'}`}
            >
              <Text className={activeSection === item.id ? 'font-bold text-white' : 'font-semibold text-textPrimary dark:text-dark-textPrimary'}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}
      {editZone}
    </View>
  );
}
