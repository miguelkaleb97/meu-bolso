import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import colors from '../colors';
import Card from '../components/Card';
import TransactionItem from '../components/TransactionItem';
import { useFinance } from '../contexts/FinanceContext';
import { brl } from '../services/format';

export default function HomeScreen() {
  const { items, balance, income, expense, byCat } = useFinance();
  const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  return (
    <ScrollView contentContainerStyle={styles.c}>
      <Card style={{ backgroundColor: colors.primary, borderColor: colors.primary }}>
        <Text style={{ color: '#CCFBF1' }}>Saldo atual</Text>
        <Text style={styles.balance}>{brl(balance)}</Text>
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          <View style={{ flex: 1 }}><Text style={{ color: '#CCFBF1' }}>Receitas</Text><Text style={styles.sub}>{brl(income)}</Text></View>
          <View style={{ flex: 1 }}><Text style={{ color: '#CCFBF1' }}>Despesas</Text><Text style={styles.sub}>{brl(expense)}</Text></View>
        </View>
      </Card>

      <Card>
        <Text style={styles.h}>Gastos por categoria</Text>
        {cats.length === 0 && <Text style={{ color: colors.muted }}>Nenhuma despesa ainda.</Text>}
        {cats.map(([name, v]) => (
          <View key={name} style={{ marginTop: 10 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: colors.text }}>{name}</Text><Text style={{ color: colors.muted }}>{brl(v)}</Text>
            </View>
            <View style={styles.track}><View style={[styles.fill, { width: Math.max(4, (v / expense) * 100) + '%' }]} /></View>
          </View>
        ))}
      </Card>

      <Card>
        <Text style={styles.h}>Últimos lançamentos</Text>
        {items.length === 0 && <Text style={{ color: colors.muted }}>Toque em “Novo” para começar.</Text>}
        {items.slice(0, 3).map((i) => <TransactionItem key={i.id} item={i} />)}
      </Card>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  c: { padding: 16 },
  balance: { color: '#fff', fontSize: 34, fontWeight: '800', marginTop: 4 },
  sub: { color: '#fff', fontWeight: '700', fontSize: 16 },
  h: { fontSize: 17, fontWeight: '700', color: colors.text },
  track: { height: 8, backgroundColor: colors.border, borderRadius: 4, marginTop: 4 },
  fill: { height: 8, backgroundColor: colors.expense, borderRadius: 4 },
});
