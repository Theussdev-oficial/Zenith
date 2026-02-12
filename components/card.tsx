import React from "react";
import { View, ViewProps } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { cn } from "@/lib/utils";

interface CardProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
  animated?: boolean;
  delay?: number;
}

export function Card({ children, className, animated = true, delay = 0, ...props }: CardProps) {
  const content = (
    <View
      className={cn(
        "bg-surface border border-border rounded-2xl p-4",
        className
      )}
      {...props}
    >
      {children}
    </View>
  );

  if (animated) {
    return (
      <Animated.View entering={FadeInUp.delay(delay).springify()}>
        {content}
      </Animated.View>
    );
  }

  return content;
}
