import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons, AntDesign } from '@expo/vector-icons';

export function TaskItem({ task, onToggle, onDelete, onToggleTimer, onResetTimer, onSetTimer }) {
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  };

  const isTimeUp = task.remainingTime === 0 && task.targetTime > 0;
  const isLowTime = task.remainingTime > 0 && task.remainingTime <= 60;

  return (
    <View style={[styles.card, isTimeUp ? styles.timeUp : null]}>
      <View style={styles.row}>
        <TouchableOpacity onPress={() => onToggle(task.id)} style={[styles.checkbox, task.completed ? styles.checkboxChecked : null]}>
          {task.completed && <AntDesign name="check" size={14} color="white" />}
        </TouchableOpacity>

        <Text style={[styles.taskText, task.completed ? styles.completedText : null]}>{task.text}</Text>

        <TouchableOpacity onPress={() => onDelete(task.id)} style={styles.iconButton} accessibilityLabel="Excluir tarefa">
          <AntDesign name="delete" size={18} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      <View style={styles.rowBetween}>
        <View style={styles.rowInline}>
          <MaterialIcons name="schedule" size={16} color="#6B7280" />
          <Text style={[styles.timeText, isTimeUp ? styles.timeTextRed : isLowTime ? styles.timeTextOrange : task.isTimerRunning ? styles.timeTextBlue : null]}>{formatTime(task.remainingTime)}</Text>
          {isTimeUp && <Text style={styles.timeUpLabel}> ⏰ Tempo esgotado!</Text>}
        </View>

        <View style={styles.rowInline}>
          <TouchableOpacity onPress={() => onToggleTimer(task.id)} disabled={task.remainingTime === 0} style={[styles.smallButton, task.isTimerRunning ? styles.btnRunning : styles.btnIdle]}>
            {task.isTimerRunning ? <MaterialIcons name="pause" size={16} color="#92400E" /> : <MaterialIcons name="play-arrow" size={16} color="#1D4ED8" />}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => onResetTimer(task.id)} style={styles.smallButtonAlt}>
            <MaterialIcons name="refresh" size={16} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity onPress={() => onSetTimer(task.id, 5)} style={styles.timeAdjustBtn}><Text style={styles.timeAdjustText}>+5 min</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onSetTimer(task.id, 10)} style={styles.timeAdjustBtn}><Text style={styles.timeAdjustText}>+10 min</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onSetTimer(task.id, 15)} style={styles.timeAdjustBtn}><Text style={styles.timeAdjustText}>+15 min</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onSetTimer(task.id, -5)} disabled={task.targetTime < 300} style={[styles.timeAdjustBtn, task.targetTime < 300 ? styles.disabledBtn : null]}><Text style={styles.timeAdjustText}>-5 min</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 12, marginBottom: 10, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 6 },
  timeUp: { borderWidth: 1.5, borderColor: '#FB7185' },
  row: { flexDirection: 'row', alignItems: 'center' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  rowInline: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  checkbox: { width: 28, height: 28, borderRadius: 8, borderWidth: 2, borderColor: '#D1D5DB', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  checkboxChecked: { backgroundColor: '#2563EB', borderColor: '#2563EB' },
  taskText: { flex: 1, fontSize: 16, color: '#111827' },
  completedText: { color: '#9CA3AF', textDecorationLine: 'line-through' },
  iconButton: { padding: 6 },
  timeText: { marginLeft: 6, color: '#6B7280' },
  timeTextRed: { color: '#DC2626' },
  timeTextOrange: { color: '#EA580C' },
  timeTextBlue: { color: '#1D4ED8' },
  timeUpLabel: { color: '#DC2626', marginLeft: 6, fontSize: 12 },
  smallButton: { padding: 8, borderRadius: 8, marginLeft: 8 },
  smallButtonAlt: { padding: 8, borderRadius: 8, marginLeft: 8, backgroundColor: '#F3F4F6' },
  btnRunning: { backgroundColor: '#FEF3C7' },
  btnIdle: { backgroundColor: '#DBEAFE' },
  buttonRow: { flexDirection: 'row', marginTop: 10, gap: 8 },
  timeAdjustBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, backgroundColor: '#EFF6FF', alignItems: 'center' },
  timeAdjustText: { color: '#1E40AF', fontSize: 12 },
  disabledBtn: { opacity: 0.5 },
});
