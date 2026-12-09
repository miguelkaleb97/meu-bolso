import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadTransactions, saveTransactions } from '../services/storage';

export const CATEGORIAS = ['Alimentação', 'Transporte', 'Moradia', 'Lazer', 'Saúde', 'Estudos', 'Salário', 'Outros'];

const Ctx = createContext(null);

export function FinanceProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions().then((l) => { setItems(l); setLoading(false); });
  }, []);

  const persist = (next) => {
    setItems(next);
    saveTransactions(next).catch(() => {});
  };
  const add = (t) =>
    persist([{ ...t, id: String(Date.now()) + Math.random().toString(36).slice(2, 6), date: new Date().toISOString() }, ...items]);
  const remove = (id) => persist(items.filter((i) => i.id !== id));

  const totals = useMemo(() => {
    let income = 0, expense = 0;
    const byCat = {};
    items.forEach((i) => {
      if (i.type === 'income') income += i.value;
      else { expense += i.value; byCat[i.category] = (byCat[i.category] || 0) + i.value; }
    });
    return { income, expense, balance: income - expense, byCat };
  }, [items]);

  return <Ctx.Provider value={{ items, loading, add, remove, ...totals }}>{children}</Ctx.Provider>;
}

export const useFinance = () => useContext(Ctx);
