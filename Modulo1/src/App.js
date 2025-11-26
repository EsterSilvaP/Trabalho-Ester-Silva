import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TaskItem } from './components/TaskItem.js';
import { ProgressBar } from './components/ProgressBar.js';
import { AntDesign } from '@expo/vector-icons';

export default function App() {
  const [tasks, setTasks] = useState([

  ]);

  const [newTaskText, setNewTaskText] = useState('');
  const [showCompleted, setShowCompleted] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTasks(prevTasks =>
        prevTasks.map(task => {
          if (task.isTimerRunning && task.remainingTime > 0) {
            const newRemainingTime = task.remainingTime - 1;
            if (newRemainingTime === 0) {
              return { ...task, remainingTime: 0, isTimerRunning: false };
            }
            return { ...task, remainingTime: newRemainingTime };
          }
          return task;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const pendingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);
  const completedCount = completedTasks.length;
  const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTimer = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, isTimerRunning: !task.isTimerRunning } : task
    ));
  };

  const resetTimer = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, remainingTime: task.targetTime, isTimerRunning: false } : task
    ));
  };

  const setTimerDuration = (id, minutes) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const newTime = task.targetTime + (minutes * 60);
        return {
          ...task,
          targetTime: Math.max(0, newTime),
          remainingTime: Math.max(0, newTime),
          isTimerRunning: false
        };
      }
      return task;
    }));
  };

  const addTask = () => {
    if (newTaskText.trim()) {
      const newTask = {
        id: Date.now().toString(),
        text: newTaskText.trim(),
        completed: false,
        targetTime: 1500,
        remainingTime: 1500,
        isTimerRunning: false,
      };
      setTasks([...tasks, newTask]);
      setNewTaskText('');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>Minhas Tarefas</Text>
          <Text style={styles.subtitle}>{completedCount} de {tasks.length} concluídas</Text>
        </View>

        <ProgressBar progress={progress} />

        <View style={styles.inputRow}>
          <TextInput
            value={newTaskText}
            onChangeText={setNewTaskText}
            placeholder="Adicionar nova tarefa..."
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={addTask}
          />
          <TouchableOpacity onPress={addTask} style={styles.addButton} accessibilityLabel="Adicionar tarefa">
            <AntDesign name="plus" size={20} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.list}>
          {pendingTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onToggleTimer={toggleTimer}
              onResetTimer={resetTimer}
              onSetTimer={setTimerDuration}
            />
          ))}
        </View>

        {pendingTasks.length === 0 && completedTasks.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Nenhuma tarefa ainda. Adicione uma acima!</Text>
          </View>
        )}

        {completedTasks.length > 0 && (
          <View style={styles.completedSection}>
            <TouchableOpacity onPress={() => setShowCompleted(!showCompleted)} style={styles.completedToggle}>
              <Text style={styles.completedToggleText}>Concluídas ({completedTasks.length})</Text>
            </TouchableOpacity>

            {showCompleted && (
              <View style={styles.list}>
                {completedTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                    onToggleTimer={toggleTimer}
                    onResetTimer={resetTimer}
                    onSetTimer={setTimerDuration}
                  />
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#E6F9FF' },
  container: { padding: 16 },
  header: { marginBottom: 12 },
  title: { fontSize: 22, color: '#0b3a66', fontWeight: '700' },
  subtitle: { color: '#6b7280', marginTop: 4 },
  inputRow: { flexDirection: 'row', gap: 8, marginVertical: 12, alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#fff', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  addButton: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#2563eb', alignItems: 'center', justifyContent: 'center' },
  list: { marginTop: 8 },
  empty: { padding: 32, alignItems: 'center' },
  emptyText: { color: '#9ca3af' },
  completedSection: { marginTop: 16 },
  completedToggle: { padding: 12, backgroundColor: 'rgba(255,255,255,0.5)', borderRadius: 12 },
  completedToggleText: { color: '#374151', fontWeight: '600' },
});
