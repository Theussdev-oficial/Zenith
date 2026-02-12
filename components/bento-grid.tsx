import React from "react";
import { View, ViewProps } from "react-native";
import { cn } from "@/lib/utils";

interface BentoGridProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoGrid({ children, className, ...props }: BentoGridProps) {
  return (
    <View
      className={cn("gap-4 px-6", className)}
      style={{
        display: "flex",
        flexDirection: "column",
      }}
      {...props}
    >
      {children}
    </View>
  );
}

interface BentoGridItemProps extends ViewProps {
  children: React.ReactNode;
  span?: 1 | 2;
  className?: string;
}

export function BentoGridItem({ children, span = 1, className, ...props }: BentoGridItemProps) {
  return (
    <View
      className={cn(span === 2 && "col-span-2", className)}
      {...props}
    >
      {children}
    </View>
  );
}
