import React from 'react';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { OtpVerifyForm } from '@/components/otp-verify-form';

export default function VerifyToken() {
  return (
    <SafeAreaView className="justify-center p-4">
      <OtpVerifyForm />
    </SafeAreaView>
  );
}
