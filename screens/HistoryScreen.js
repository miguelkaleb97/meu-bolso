import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, TextInput, StyleSheet } from 'react-native';
import colors from '../colors';
import Card from '../components/Card';
import Chip from '../components/Chip';
import TransactionItem from '../components/TransactionItem';
import { useFinance } from '../contexts/FinanceContext';

export default function HistoryScreen() {
  const { items, remove } = useFinance();
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('all');

  const lista = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return items.filter((i) =>
      (filtro === 'all' || i.type === filtro) &&
      (!q || i.description.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)));
  }, [items, busca, filtro]);

  return (
    <ScrollView contentContainerStyle={styles.c}>
      <TextInput style={styles.in} value={busca} onChangeText={setBusca} placeholder="🔍 Buscar por nome ou categoria" />
      <View style={{ flexDirection: 'row' }}>
        <Chip label="Todos" active={filtro === 'all'} onPress={() => setFiltro('all')} />
        <Chip label="Receitas" active={filtro === 'income'} onPress={() => setFiltro('income')} />
        <Chip label="Despesas" active={filtro === 'expense'} onPress={() => setFiltro('expense')} />
      </View>
      <Card>
        {lista.length === 0 && <Text style={{ color: colors.muted }}>Nenhum lançamento encontrado.</Text>}
        {lista.map((i) => <TransactionItem key={i.id} item={i} onDelete={remove} />)}
      </Card>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  c: { padding: 16 },
  in: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, fontSize: 16, marginBottom: 10, backgroundColor: '#fff', color: colors.text },
});
