import { useRef, useState, type ComponentRef, type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  View,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeContext } from '@/context/ThemeContext';

export interface AuthScreenShellProps {
  children: ReactNode | ((keyboardActionVisible: boolean) => ReactNode);
  /** Instagram-style bottom switcher strip */
  footer?: ReactNode;
  contentBottom?: number;
  keyboardAction?: ReactNode;
}

/**
 * Soft Canva-like atmosphere + Instagram-like centered content.
 * Gradient follows theme so VCPROS light/dark logos stay readable.
 */
export function AuthScreenShell({
  children,
  footer,
  contentBottom = 24,
  keyboardAction,
}: AuthScreenShellProps) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [keyboardTop, setKeyboardTop] = useState<number | null>(null);
  const adjustForAndroidKeyboard = Boolean(keyboardAction) && Platform.OS === 'android';
  const keyboardActionVisible = adjustForAndroidKeyboard && keyboardTop !== null;
  const insets = useSafeAreaInsets();
  const { theme } = useThemeContext();
  const isDark = theme === 'dark';

  const gradientColors: [string, string, string] = isDark
    ? ['#030712', '#0b1329', '#0f172a']
    : ['#f0f7ff', '#ffffff', '#f8fafc'];

  return (
    <View className="flex-1 bg-[#f0f7ff] dark:bg-[#030712]">
      <LinearGradient
        colors={gradientColors}
        locations={[0, 0.5, 1]}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {/* Ambient background glows with soft opacity */}
      <View
        style={{ pointerEvents: 'none' }}
        className={`absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl opacity-30 ${
          isDark ? 'bg-sky-500/20' : 'bg-sky-400/25'
        }`}
      />
      <View
        style={{ pointerEvents: 'none' }}
        className={`absolute -bottom-24 -left-24 h-96 w-96 rounded-full blur-3xl opacity-25 ${
          isDark ? 'bg-indigo-500/20' : 'bg-cyan-300/30'
        }`}
      />

      <SafeAreaView className="flex-1" edges={['top', 'left', 'right', 'bottom']}>
        <KeyboardAvoidingView
          className="flex-1"
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={keyboardActionVisible ? { maxHeight: Math.max(0, keyboardTop - insets.top) } : undefined}
        >
          <ScrollView
            ref={scrollRef}
            style={styles.scrollViewport}
            contentContainerStyle={{
              flexGrow: keyboardActionVisible ? 0 : 1,
              paddingHorizontal: 28,
              paddingTop: 12,
              paddingBottom: contentBottom,
            }}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="none"
            nestedScrollEnabled={adjustForAndroidKeyboard}
            onKeyboardDidShow={adjustForAndroidKeyboard ? ({ endCoordinates }) => {
              if (TextInput.State.currentlyFocusedInput()) setKeyboardTop(endCoordinates.screenY);
            } : undefined}
            onKeyboardDidHide={adjustForAndroidKeyboard ? () => setKeyboardTop(null) : undefined}
            showsVerticalScrollIndicator={keyboardActionVisible}
          >
            <View
              className={keyboardActionVisible
                ? 'shrink-0'
                : adjustForAndroidKeyboard ? 'grow justify-center' : 'flex-1 justify-center'}
            >
              {typeof children === 'function' ? children(keyboardActionVisible) : children}
            </View>
          </ScrollView>
          {keyboardActionVisible ? (
            <View
              className="shrink-0 px-7 pb-3"
              onLayout={({ nativeEvent }) => {
                const focusedInput = TextInput.State.currentlyFocusedInput();
                if (!focusedInput) return;
                scrollRef.current?.scrollResponderScrollNativeHandleToKeyboard(
                  focusedInput,
                  nativeEvent.layout.height + 32,
                  true,
                );
              }}
            >
              {keyboardAction}
            </View>
          ) : footer ? (
            <View
              className={`border-t px-6 py-4 ${
                isDark
                  ? 'border-white/10 bg-slate-950/70'
                  : 'border-black/5 bg-white/70'
              }`}
            >
              {footer}
            </View>
          ) : null}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollViewport: {
    flex: 1,
    minHeight: 0,
  },
});
