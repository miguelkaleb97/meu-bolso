import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, StyleSheet } from 'react-native';
import colors from '../colors';
import Card from '../components/Card';
import Button from '../components/Button';
import Chip from '../components/Chip';
import { useFinance, CATEGORIAS } from '../contexts/FinanceContext';

export default function AddScreen({ onSaved }) {
  const { add } = useFinance();
  const [type, setType] = useState('expense');
  const [description, setDescription] = useState('');
  const [valor, setValor] = useState('');
  const [category, setCategory] = useState(CATEGORIAS[0]);
  const [erro, setErro] = useState('');

  const salvar = () => {
    const value = parseFloat(valor.replace(',', '.'));
    if (!description.trim()) return setErro('Informe uma descrição.');
    if (!value || value <= 0) return setErro('Informe um valor maior que zero.');
    add({ type, description: description.trim(), value, category });
    setDescription(''); setValor(''); setErro('');
    onSaved && onSaved();
  };

  return (
    <ScrollView contentContainerStyle={styles.c} keyboardShouldPersistTaps="handled">
      <Card>
        <Text style={styles.l}>Tipo</Text>
        <View style={{ flexDirection: 'row' }}>
          <Chip label="Despesa" active={type === 'expense'} onPress={() => setType('expense')} />
          <Chip label="Receita" active={type === 'income'} onPress={() => setType('income')} />
        </View>
        <Text style={styles.l}>Descrição</Text>
        <TextInput style={styles.in} value={description} onChangeText={setDescription} placeholder="Ex.: Mercado" />
        <Text style={styles.l}>Valor (R$)</Text>
        <TextInput style={styles.in} value={valor} onChangeText={setValor} placeholder="0,00" keyboardType="decimal-pad" />
        <Text style={styles.l}>Categoria</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {CATEGORIAS.map((c) => <Chip key={c} label={c} active={category === c} onPress={() => setCategory(c)} />)}
        </View>
        {!!erro && <Text style={{ color: colors.expense, marginBottom: 10 }}>{erro}</Text>}
        <Button title="Salvar lançamento" onPress={salvar} />
      </Card>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  c: { padding: 16 },
  l: { fontWeight: '700', color: colors.text, marginTop: 8, marginBottom: 6 },
  in: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, fontSize: 16, marginBottom: 8, backgroundColor: '#fff', color: colors.text },
});
