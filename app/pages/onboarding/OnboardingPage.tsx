// pages/onboarding/OnboardingPage.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { Dimensions, Keyboard, Platform, View, type KeyboardEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useOnboardingStepper } from '@/pages/onboarding/Hooks/useOnboardingStepper';
import { OnboardingFlowRenderer } from '@/pages/onboarding/Components/OnboardingFlowRenderer';
import { OnboardingFlowFooter } from '@/pages/onboarding/Components/OnboardingFlowFooter';
import { OnboardingFlowHeader } from '@/pages/onboarding/Components/OnboardingFlowHeader';
import {
  countProgressSteps,
  progressStepIndex,
} from '@/pages/onboarding/types/onboardingFlow.types';

export function OnboardingScreen() {
  const {
    currentItem,
    draft,
    updateDraft,
    errors,
    isSaving,
    isGeneratingCopy,
    copyAssist,
    canGoBack,
    canSkip,
    flowIndex,
    completionPercent,
    nextStep,
    prevStep,
    skipStep,
    finalizeOnboarding,
  } = useOnboardingStepper();

  const isWelcome = currentItem.kind === 'welcome';
  const isComplete = currentItem.kind === 'complete';
  const showChrome = !isWelcome && !isComplete;
  const [keyboardTop, setKeyboardTop] = useState<number | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    const isIOS = Platform.OS === 'ios';
    const updateKeyboardTop = (frame: KeyboardEvent['endCoordinates'] | undefined) => {
      const screenHeight = Dimensions.get('screen').height;
      // A floating iPad keyboard should not pull the whole footer up.
      const coversBottom = frame && frame.screenY < screenHeight
        && (!isIOS || frame.screenY + frame.height >= screenHeight - 1);
      setKeyboardTop(coversBottom ? frame.screenY : null);
    };

    updateKeyboardTop(Keyboard.metrics() ?? undefined);
    const change = Keyboard.addListener(isIOS ? 'keyboardWillChangeFrame' : 'keyboardDidShow', (event) => {
      if (isIOS) Keyboard.scheduleLayoutAnimation(event);
      updateKeyboardTop(event.endCoordinates);
    });
    const hide = Keyboard.addListener(isIOS ? 'keyboardWillHide' : 'keyboardDidHide', (event) => {
      if (isIOS) Keyboard.scheduleLayoutAnimation(event);
      setKeyboardTop(null);
    });
    return () => {
      change.remove();
      hide.remove();
    };
  }, []);

  const totalProgressSteps = useMemo(() => countProgressSteps(), []);
  const activeProgressIndex = useMemo(() => progressStepIndex(flowIndex), [flowIndex]);

  return (
    <SafeAreaView
      className="flex-1 bg-background dark:bg-dark-background"
      edges={isWelcome || isComplete ? ['top'] : ['top', 'left', 'right']}
      style={showChrome && keyboardTop !== null ? { maxHeight: keyboardTop } : undefined}
    >
      {showChrome ? (
        <OnboardingFlowHeader
          canGoBack={canGoBack}
          canSkip={canSkip}
          isSaving={isSaving}
          progressIndex={Math.max(0, activeProgressIndex)}
          totalProgressSteps={totalProgressSteps}
          onBack={prevStep}
          onSkip={skipStep}
        />
      ) : null}

      <View className="flex-1">
        <View
          collapsable={false}
          className="flex-1"
          style={showChrome ? { minHeight: 0, overflow: 'hidden' } : undefined}
        >
          <OnboardingFlowRenderer
            currentItem={currentItem}
            draft={draft}
            errors={errors}
            isSaving={isSaving}
            isGeneratingCopy={isGeneratingCopy}
            copyAssist={copyAssist}
            completionPercent={completionPercent}
            updateDraft={updateDraft}
            onWelcomeNext={nextStep}
            onBack={canGoBack ? prevStep : undefined}
            onFinish={finalizeOnboarding}
          />
        </View>

        <OnboardingFlowFooter
          currentItem={currentItem}
          isSaving={isSaving}
          keyboardDocked={keyboardTop !== null}
          onContinue={nextStep}
        />
      </View>
    </SafeAreaView>
  );
}

export default OnboardingScreen;
