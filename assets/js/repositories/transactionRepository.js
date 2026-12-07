// VERİ ERİŞİM KATMANI: Sadece localStorage ile konuşur, iş kuralı içermez.
import { STORAGE_KEYS } from "../config.js";

export const TransactionRepository = {
  getAll() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)) || [];
    } catch {
      return [];
    }
  },

  save(transaction) {
    const list = this.getAll();
    list.push(transaction);
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(list));
  }
};