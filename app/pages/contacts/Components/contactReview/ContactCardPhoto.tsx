import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { IdCard, CreditCard, Check, ScanLine, ImagePlus, Maximize2, Crop, RotateCw } from 'lucide-react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import { Image } from 'expo-image';
import { MediaImage } from '@/common/ui/MediaImage';
import { useContactReview } from '../../Hooks/useContactReview';

type ContactCardPhotoProps = Pick<ReturnType<typeof useContactReview>, 'hasPhoto' | 'editing' | 'isBadge' | 'card' | 'openViewer' | 'storedImageUrl' | 'reading' | 'busy' | 'replaceCard' | 'toggleCrop' | 'rotating' | 'rotate'>;

export function ContactCardPhoto({
  hasPhoto,
  editing,
  isBadge,
  card,
  openViewer,
  storedImageUrl,
  reading,
  busy,
  replaceCard,
  toggleCrop,
  rotating,
  rotate,
}: ContactCardPhotoProps) {
  return (
    <>
      {/* GROUP 5: Business Card Section */}
      {(hasPhoto || editing) && (
        <View className="rounded-2xl bg-card dark:bg-[#1c1c1e] border border-black/5 dark:border-white/10 overflow-hidden shadow-sm mb-4">
          <View className="px-4 py-3 flex-row items-center justify-between border-b border-black/5 dark:border-white/10">
            <View className="flex-row items-center">
              {isBadge ? (
                <IdCard color="#94a3b8" size={15} strokeWidth={2} />
              ) : (
                <CreditCard color="#94a3b8" size={15} strokeWidth={2} />
              )}
              <Text className="text-xs font-semibold text-textMuted dark:text-dark-textMuted ml-1.5 uppercase tracking-wide">
                {isBadge ? 'Event Badge' : 'Business Card'}
              </Text>
            </View>
            {card && (card.edgeDetected || card.autoCropped) ? (
              <View className="flex-row items-center rounded-full bg-emerald-500/15 px-2 py-0.5">
                <Check color="#059669" size={11} strokeWidth={3} />
                <Text className="ml-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {card.edgeDetected ? 'Card detected' : 'Cropped'}
                </Text>
              </View>
            ) : null}
          </View>

          <GestureDetector gesture={openViewer}>
          <View
            accessibilityHint={hasPhoto ? 'Double tap to view the card photo full screen' : undefined}
            className="relative overflow-hidden bg-slate-100 dark:bg-black/40"
            style={{ aspectRatio: 1.586 }}
          >
            {card ? (
              <Image source={{ uri: card.uri }} style={{ flex: 1 }} contentFit="contain" transition={120} />
            ) : storedImageUrl ? (
              <MediaImage sourceUrl={storedImageUrl} style={{ flex: 1 }} contentFit="contain" accessibilityLabel="Business card" />
            ) : (
              <View className="flex-1 items-center justify-center px-6">
                <CreditCard color="#94a3b8" size={36} strokeWidth={1.5} />
                <Text className="mt-2 text-center text-xs text-textMuted dark:text-dark-textMuted">
                  No business card photo attached
                </Text>
              </View>
            )}

            {/* Edit overlays: Scan / Upload / Rotate / Crop */}
            {editing && !reading && (
              <View pointerEvents="box-none" className={`absolute inset-0 items-center justify-center p-3 ${hasPhoto ? 'bg-black/40' : ''}`}>
                <View className="flex-row gap-3">
                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={hasPhoto ? 'Retake business card photo' : 'Scan business card'}
                    disabled={busy}
                    onPress={() => { void replaceCard('scan'); }}
                    className="flex-row items-center justify-center rounded-full bg-black/85 px-4 py-2.5 border border-white/20 shadow-md"
                  >
                    <ScanLine color="#FFFFFF" size={16} strokeWidth={2.2} />
                    <Text className="ml-2 text-xs font-bold text-white">
                      {hasPhoto ? 'Retake' : 'Scan Card'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel="Upload photo from library"
                    disabled={busy}
                    onPress={() => { void replaceCard('library'); }}
                    className="flex-row items-center justify-center rounded-full bg-black/85 px-4 py-2.5 border border-white/20 shadow-md"
                  >
                    <ImagePlus color="#FFFFFF" size={16} strokeWidth={2.2} />
                    <Text className="ml-2 text-xs font-bold text-white">Upload</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Top-right card photo tools (Rotate / Toggle Crop) */}
            {editing && card && !reading && (
              <View className="absolute right-2.5 top-2.5 flex-row gap-2">
                {card.originalUri && (
                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={card.autoCropped ? 'Show full photo' : 'Crop to card'}
                    onPress={toggleCrop}
                    className="h-8 flex-row items-center rounded-full bg-black/75 px-2.5 border border-white/20"
                  >
                    {card.autoCropped ? <Maximize2 color="#FFFFFF" size={13} /> : <Crop color="#FFFFFF" size={13} />}
                    <Text className="ml-1 text-[11px] font-semibold text-white">
                      {card.autoCropped ? 'Full' : 'Crop'}
                    </Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel="Rotate photo"
                  disabled={rotating}
                  onPress={rotate}
                  className="h-8 w-8 items-center justify-center rounded-full bg-black/75 border border-white/20"
                >
                  {rotating ? <ActivityIndicator color="#FFFFFF" size="small" /> : <RotateCw color="#FFFFFF" size={14} />}
                </TouchableOpacity>
              </View>
            )}

            {/* Reading spinner */}
            {reading && (
              <View className="absolute inset-0 items-center justify-center bg-black/65">
                <ActivityIndicator color="#FFFFFF" size="large" />
                <Text className="mt-2.5 text-xs font-semibold text-white">Reading Card…</Text>
              </View>
            )}
          </View>
          </GestureDetector>
        </View>
      )}
    </>
  );
}
