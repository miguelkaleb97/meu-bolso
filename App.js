import React, { useState } from 'react';
import { View, Text, SafeAreaView, StatusBar, Platform, ActivityIndicator, StyleSheet } from 'react-native';
import colors from './colors';
import { FinanceProvider, useFinance } from './contexts/FinanceContext';
import TabBar from './components/TabBar';
import HomeScreen from './screens/HomeScreen';
import AddScreen from './screens/AddScreen';
import HistoryScreen from './screens/HistoryScreen';

const TABS = [
  { key: 'home', label: 'Início', icon: '🏠' },
  { key: 'add', label: 'Novo', icon: '➕' },
  { key: 'history', label: 'Histórico', icon: '📋' },
];

function Main() {
  const [tab, setTab] = useState('home');
  const { loading } = useFinance();
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrap}>
        <View style={styles.header}><Text style={styles.title}>💰 Meu Bolso</Text></View>
        <View style={{ flex: 1 }}>
          {loading ? <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} /> : (
            <>
              {tab === 'home' && <HomeScreen />}
              {tab === 'add' && <AddScreen onSaved={() => setTab('history')} />}
              {tab === 'history' && <HistoryScreen />}
            </>
          )}
        </View>
        <TabBar tabs={TABS} current={tab} onChange={setTab} />
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return <FinanceProvider><Main /></FinanceProvider>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  wrap: { flex: 1, width: '100%', maxWidth: 600, alignSelf: 'center' },
  header: { padding: 16, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontSize: 22, fontWeight: '800', color: colors.primary },
});
