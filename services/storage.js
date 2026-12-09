import AsyncStorage from '@react-native-async-storage/async-storage';
const KEY = '@meubolso:transacoes';

export async function loadTransactions() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export async function saveTransactions(list) {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}
