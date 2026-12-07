// Uygulama genelinde kullanılan sabitler (tek yerden yönetilir)

export const TRANSACTION_TYPES = {
  INCOME: "gelir",
  EXPENSE: "gider"
};

export const INCOME_KDV_RATE = 20;   // Gelirlerde sabit KDV oranı (%)
export const TAX_RATE = 0.2;         // Kurumlar/gelir vergisi oranı (%20)

export const STORAGE_KEYS = {
  TRANSACTIONS: "transactions",
  PASSWORD: "password"
};