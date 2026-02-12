import React from "react";
import { View, ViewProps, Pressable } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

interface PremiumCardProps extends ViewProps {
  children: React.ReactNode;
  onPress?: () => void;
  large?: boolean;
  className?: string;
  animated?: boolean;
  delay?: number;
}

export function PremiumCard({
  children,
  onPress,
  large = false,
  className,
  animated = true,
  delay = 0,
  ...props
}: PremiumCardProps) {
  const colors = useColors();

  const cardContent = (
    <View
      className={cn(
        "rounded-3xl p-5",
        "border",
        large && "col-span-2",
        className
      )}
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border,
      }}
      {...props}
    >
      {children}
    </View>
  );

  if (animated) {
    return (
      <Animated.View entering={FadeInUp.delay(delay)}>
        {onPress ? (
          <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}>
            {cardContent}
          </Pressable>
        ) : (
          cardContent
        )}
      </Animated.View>
    );
  }

  return onPress ? (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}>
      {cardContent}
    </Pressable>
  ) : (
    cardContent
  );
}
