import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import colors from '../colors';
import { brl, dataBR } from '../services/format';

export default function TransactionItem({ item, onDelete }) {
  const inc = item.type === 'income';
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.desc}>{item.description}</Text>
        <Text style={styles.meta}>{item.category} • {dataBR(item.date)}</Text>
      </View>
      <Text style={[styles.val, { color: inc ? colors.income : colors.expense }]}>{inc ? '+' : '-'} {brl(item.value)}</Text>
      {onDelete && (
        <Pressable onPress={() => onDelete(item.id)} style={styles.del}>
          <Text style={{ color: colors.expense, fontWeight: '700' }}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  desc: { fontSize: 15, fontWeight: '600', color: colors.text },
  meta: { fontSize: 12, color: colors.muted, marginTop: 2 },
  val: { fontWeight: '700', marginLeft: 8 },
  del: { marginLeft: 10, padding: 6 },
});
