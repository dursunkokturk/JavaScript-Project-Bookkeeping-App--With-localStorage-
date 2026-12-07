// İŞ MANTIĞI KATMANI: Gelir/gider oluşturma, doğrulama ve KDV hesabı.
import { TRANSACTION_TYPES, INCOME_KDV_RATE } from "../config.js";
import { createTransaction } from "../models/transaction.js";
import { TransactionRepository } from "../repositories/transactionRepository.js";

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export const TransactionService = {

  // Gelir ve gider için ortak akış (eski addIncome/addExpense tekrarı burada tek olur)
  create(type, { category, amount, kdvRate, date, description, descriptionDetail }) {
    if (!category || !amount || !date) {
      throw new Error("Lütfen Zorunlu Alanları Doldurunuz (Kategori, Tutar, Tarih).");
    }

    const kdvCalculated = round2((amount / 100) * kdvRate);
    const totalAmount = round2(amount + kdvCalculated);

    const transaction = createTransaction({
      type,
      category,
      amount,
      kdvRate,
      kdvCalculated,
      totalAmount,
      date,
      description,
      descriptionDetail
    });

    TransactionRepository.save(transaction);
    return transaction;
  },

  addIncome(data) {
    return this.create(TRANSACTION_TYPES.INCOME, { ...data, kdvRate: INCOME_KDV_RATE });
  },

  addExpense(data) {
    return this.create(TRANSACTION_TYPES.EXPENSE, { ...data, kdvRate: data.kdvRate || 0 });
  },

  getAll() {
    return TransactionRepository.getAll();
  }
};