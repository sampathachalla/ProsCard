import { View } from 'react-native';
import { CardEditorFieldGroup } from './CardEditorFieldGroup';
import { AlignLeft } from 'lucide-react-native';
import { EditorInput } from './EditorInput';
import { CARD_TEXT_LIMITS } from '@/utils/cardTextLayout';
import type { EditorContentProps } from '../../types/cardSectionEditor.types';

type BioContentProps = Pick<
  EditorContentProps,
  | 'taglineCharacterLimit'
  | 'fullOpen'
  | 'taglineValue'
  | 'onFieldChange'
  | 'windowHeight'
  | 'editBarCollapsed'
  | 'bioVal'
>;

export function BioContent({ taglineCharacterLimit, fullOpen, taglineValue, onFieldChange, windowHeight, editBarCollapsed, bioVal }: BioContentProps) {
  return (
    <View>
      <CardEditorFieldGroup title="Professional Biography" icon={AlignLeft}>
        <EditorInput
          label="Tagline"
          maxLength={taglineCharacterLimit}
          size={fullOpen ? 'base' : 'sm'}
          value={taglineValue}
          onChangeText={(val) => onFieldChange('tagline', val)}
          placeholder="e.g. Building thoughtful digital products"
        />
        <EditorInput
          label="Biography"
          maxLength={CARD_TEXT_LIMITS.bio}
          // The fully open sheet has room for a writing area about half the screen tall.
          minHeight={fullOpen ? Math.max(260, Math.round(windowHeight * 0.45)) : editBarCollapsed ? 240 : 180}
          size={fullOpen ? 'lg' : 'sm'}
          multiline
          value={bioVal}
          onChangeText={(val) => onFieldChange('bio', val)}
          placeholder="Write your professional bio, mission, background, and achievements..."
        />
      </CardEditorFieldGroup>
    </View>
  );
}
