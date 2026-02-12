const fs = require('fs');
const path = require('path');

const screens = {
  diary: `import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

export default function DiaryScreen() {
  const [entries, setEntries] = useState([]);
  const [showModal, setShowModal] = useState(false);

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Diário</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Registre seus{"\n"}momentos.</Text>
        </View>
        <View className="px-6 gap-4">
          <TouchableOpacity onPress={() => setShowModal(true)} className="rounded-2xl py-4 items-center border border-zenith-border">
            <Text className="text-white font-inter font-semibold">+ Nova Entrada</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}`,
  notes: `import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Notas</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Organize suas{"\n"}ideias.</Text>
        </View>
        <View className="px-6 gap-4">
          <TouchableOpacity className="rounded-2xl py-4 items-center border border-zenith-border">
            <Text className="text-white font-inter font-semibold">+ Nova Nota</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}`,
  pomodoro: `import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

export default function PomodoroScreen() {
  const [time, setTime] = useState(1500);

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Pomodoro</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Foque no{"\n"}trabalho.</Text>
        </View>
        <View className="px-6 gap-4 items-center">
          <View className="w-64 h-64 rounded-full bg-zenith-surface border-4 border-zenith-border items-center justify-center">
            <Text className="text-white text-6xl font-mono font-bold">25:00</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}`,
  memories: `import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

export default function MemoriesScreen() {
  const [memories, setMemories] = useState([]);

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Memórias</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Guarde seus{"\n"}momentos.</Text>
        </View>
        <View className="px-6 gap-4">
          <TouchableOpacity className="rounded-2xl py-4 items-center border border-zenith-border">
            <Text className="text-white font-inter font-semibold">+ Nova Memória</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}`,
  budgets: `import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

export default function BudgetsScreen() {
  const [budgets] = useState([]);

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Orçamentos</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Planeje seu{"\n"}orçamento.</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}`
};

Object.entries(screens).forEach(([name, content]) => {
  const filePath = path.join(__dirname, `../app/(tabs)/${name}.tsx`);
  fs.writeFileSync(filePath, content);
  console.log(\`✓ Created \${name}.tsx\`);
});
