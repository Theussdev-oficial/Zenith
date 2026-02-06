import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useNotes } from "@/hooks/use-notes";
import { AddNoteModal } from "@/components/add-note-modal";
import { useState } from "react";

export default function NotesScreen() {
  const colors = useColors();
  const { notes, addNote, deleteNote, togglePin } = useNotes();
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddNote = (title: string, content: string, category: string) => {
    addNote({
      title,
      content,
      category,
      tags: [],
      isPinned: false,
    });
  };

  const pinnedNotes = notes.filter((n) => n.isPinned);
  const otherNotes = notes.filter((n) => !n.isPinned);

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-4xl font-bold text-foreground">Notas</Text>
          <Text className="text-base text-muted mt-1">Organize suas ideias</Text>
        </View>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="rounded-lg p-4 mb-6 active:opacity-80"
          style={{ backgroundColor: colors.foreground }}
        >
          <Text style={{ color: colors.background }} className="font-semibold text-center">
            + Nova Nota
          </Text>
        </TouchableOpacity>

        {notes.length === 0 ? (
          <View className="items-center justify-center py-12">
            <Text className="text-muted text-center">Nenhuma nota</Text>
            <Text className="text-sm text-muted text-center mt-2">Comece criando suas notas!</Text>
          </View>
        ) : (
          <View className="gap-3">
            {pinnedNotes.length > 0 && (
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">📌 Fixadas</Text>
                {pinnedNotes.map((note) => (
                  <View
                    key={note.id}
                    className="bg-surface rounded-lg p-4 border border-border mb-2"
                  >
                    <View className="flex-row items-start justify-between mb-2">
                      <View className="flex-1">
                        <Text className="text-base font-semibold text-foreground">{note.title}</Text>
                        <Text className="text-xs text-muted mt-1">{note.category}</Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => togglePin(note.id)}
                        className="w-6 h-6 items-center justify-center"
                      >
                        <Text className="text-lg">📌</Text>
                      </TouchableOpacity>
                    </View>
                    <Text className="text-sm text-foreground line-clamp-2 mb-2">
                      {note.content}
                    </Text>
                    <TouchableOpacity
                      onPress={() => deleteNote(note.id)}
                      className="w-6 h-6 items-center justify-center"
                    >
                      <Text className="text-lg text-muted">✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {otherNotes.length > 0 && (
              <View>
                {pinnedNotes.length > 0 && (
                  <Text className="text-sm font-semibold text-foreground mb-2 mt-4">Outras</Text>
                )}
                {otherNotes.map((note) => (
                  <View
                    key={note.id}
                    className="bg-surface rounded-lg p-4 border border-border mb-2"
                  >
                    <View className="flex-row items-start justify-between mb-2">
                      <View className="flex-1">
                        <Text className="text-base font-semibold text-foreground">{note.title}</Text>
                        <Text className="text-xs text-muted mt-1">{note.category}</Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => togglePin(note.id)}
                        className="w-6 h-6 items-center justify-center"
                      >
                        <Text className="text-lg text-muted">📌</Text>
                      </TouchableOpacity>
                    </View>
                    <Text className="text-sm text-foreground line-clamp-2 mb-2">
                      {note.content}
                    </Text>
                    <TouchableOpacity
                      onPress={() => deleteNote(note.id)}
                      className="w-6 h-6 items-center justify-center"
                    >
                      <Text className="text-lg text-muted">✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <AddNoteModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={handleAddNote}
      />
    </ScreenContainer>
  );
}
