// components/ui/safe-area-view.tsx
import React from "react";
import { withUniwind } from "uniwind";
import { SafeAreaView as RNSafeAreaView, SafeAreaViewProps } from "react-native-safe-area-context";

const UniSafeAreaView = withUniwind(RNSafeAreaView);

type Props = SafeAreaViewProps & {
  className?: string;
};

export function SafeAreaView({ className = "", ...props }: Props) {
  return (
    <UniSafeAreaView
      {...props}
      className={`flex-1 bg-background mt-5 mx-2 ${className}`}
    />
  );
}
