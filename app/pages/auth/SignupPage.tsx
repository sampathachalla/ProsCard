import { useState } from 'react';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { View } from 'react-native';
import { BrandLogo } from '@/common/ui/BrandLogo';
import { Button } from '@/common/ui/Button';
import { Text } from '@/common/ui/Text';
import { AuthScreenShell } from '@/pages/auth/Components/AuthScreenShell';
import { AuthSoftInput } from '@/pages/auth/Components/AuthSoftInput';
import { AuthFooterSwitch } from '@/pages/auth/Components/AuthFooterSwitch';
import { AuthFormBanner } from '@/pages/auth/Components/AuthFormBanner';
import { GoogleSignInButton } from '@/pages/auth/Components/GoogleSignInButton';
import { PasswordRequirementHints } from '@/pages/auth/Components/PasswordRequirementHints';
import { useSignup } from '@/pages/auth/Hooks/useSignup';
import { useGoogleAuth } from '@/pages/auth/Hooks/useGoogleAuth';

export default function SignupScreen() {
  const router = useRouter();
  const [showEmailForm, setShowEmailForm] = useState(false);
  const {
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    errors,
    formError,
    setFormError,
    isSubmitting,
    handleSignup,
  } = useSignup();
  const { handleGoogleAuth, isGoogleSubmitting } = useGoogleAuth('signup', {
    onError: (message) => setFormError(message),
  });

  const signupButton = (
    <Button
      label={isSubmitting ? 'Signing up…' : 'Sign up'}
      variant="primary"
      size="lg"
      loading={isSubmitting}
      disabled={isSubmitting}
      onPress={handleSignup}
      className="mt-2 w-full rounded-xl"
    />
  );

  return (
    <AuthScreenShell
      contentBottom={16}
      keyboardAction={showEmailForm ? signupButton : undefined}
      footer={
        <AuthFooterSwitch
          prompt="Have an account?"
          actionLabel="Log in"
          onPress={() => router.replace('/auth/login')}
        />
      }
    >
      {(keyboardActionVisible) => (
        <View className="w-full">
          <View className="mb-6 items-center">
            <Text
              variant="title"
              accessibilityRole="header"
              className="mb-3 text-center"
            >
              Create your VC Pros account
            </Text>
            <BrandLogo accessibilityLabel="VCPROS logo" size="xxl" variant="wordmark" />
          </View>

          <Animated.View entering={FadeInDown.delay(80).duration(400)} className="w-full">
            <AuthFormBanner message={formError} />

            <GoogleSignInButton
              label={isGoogleSubmitting ? 'Connecting to Google…' : 'Continue with Google'}
              loading={isGoogleSubmitting}
              disabled={isSubmitting}
              onPress={handleGoogleAuth}
            />

            <View className="my-5 flex-row items-center">
              <View className="h-px flex-1 bg-black/10 dark:bg-white/10" />
              <Text className="mx-4 text-xs font-semibold uppercase tracking-wide text-[#8e8e8e]">Or</Text>
              <View className="h-px flex-1 bg-black/10 dark:bg-white/10" />
            </View>

            {showEmailForm ? (
              <View>
                <AuthSoftInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Email address"
                  error={errors.email}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  accessibilityLabel="Email address"
                />

                <PasswordRequirementHints password={password} className="mb-2 -mt-1" />
                <AuthSoftInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Password"
                  error={errors.password}
                  secureTextEntry
                  accessibilityLabel="Password"
                />

                <AuthSoftInput
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Confirm password"
                  error={errors.confirmPassword}
                  secureTextEntry
                  accessibilityLabel="Confirm password"
                />

                {!keyboardActionVisible ? signupButton : null}
              </View>
            ) : (
              <Button
                label="Continue with email"
                variant="secondary"
                size="md"
                className="min-h-[52px] w-full rounded-xl"
                disabled={isSubmitting || isGoogleSubmitting}
                onPress={() => setShowEmailForm(true)}
              />
            )}

            <Text className="mt-4 text-center text-[12px] leading-4 text-[#8e8e8e] dark:text-slate-500">
              By signing up, you agree to VC Pros’s Terms and Privacy Policy.
            </Text>

          </Animated.View>
        </View>
      )}
    </AuthScreenShell>
  );
}
