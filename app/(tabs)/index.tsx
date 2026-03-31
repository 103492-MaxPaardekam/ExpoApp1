import { useMemo, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([
    "Plan my app features",
    "Build first screen",
    "Test on phone with Expo Go",
  ]);

  const remainingCount = useMemo(
    () => tasks.filter((item) => !item.startsWith("DONE:")).length,
    [tasks],
  );

  function addTask() {
    const trimmed = task.trim();
    if (!trimmed) return;
    setTasks((prev) => [trimmed, ...prev]);
    setTask("");
  }

  function toggleDone(index: number) {
    setTasks((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        return item.startsWith("DONE:")
          ? item.replace("DONE:", "").trim()
          : `DONE: ${item}`;
      }),
    );
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((item) => !item.startsWith("DONE:")));
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: "padding", android: undefined })}
        style={styles.container}
      >
        <Text style={styles.title}>My First App</Text>
        <Text style={styles.subtitle}>Ship one small feature today.</Text>

        <View style={styles.inputRow}>
          <TextInput
            value={task}
            onChangeText={setTask}
            placeholder="Add a new task"
            placeholderTextColor="#7f8c8d"
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={addTask}
          />
          <Pressable style={styles.addButton} onPress={addTask}>
            <Text style={styles.addButtonText}>Add</Text>
          </Pressable>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.countText}>{remainingCount} remaining</Text>
          <Pressable onPress={clearCompleted}>
            <Text style={styles.clearText}>Clear completed</Text>
          </Pressable>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(_, index) => String(index)}
          contentContainerStyle={styles.listContent}
          renderItem={({ item, index }) => {
            const done = item.startsWith("DONE:");
            const label = done ? item.replace("DONE:", "").trim() : item;
            return (
              <Pressable
                onPress={() => toggleDone(index)}
                style={[styles.taskCard, done && styles.taskCardDone]}
              >
                <Text style={[styles.taskText, done && styles.taskTextDone]}>
                  {label}
                </Text>
              </Pressable>
            );
          }}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f6f8fa",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#1f2d3d",
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 18,
    fontSize: 16,
    color: "#4f5d75",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dfe6e9",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#1f2d3d",
  },
  addButton: {
    backgroundColor: "#0f766e",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  addButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
  metaRow: {
    marginTop: 16,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  countText: {
    color: "#334155",
    fontSize: 14,
    fontWeight: "600",
  },
  clearText: {
    color: "#dc2626",
    fontSize: 14,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 24,
    gap: 10,
  },
  taskCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 14,
  },
  taskCardDone: {
    backgroundColor: "#ecfeff",
    borderColor: "#99f6e4",
  },
  taskText: {
    color: "#0f172a",
    fontSize: 16,
  },
  taskTextDone: {
    color: "#0f766e",
    textDecorationLine: "line-through",
  },
});
