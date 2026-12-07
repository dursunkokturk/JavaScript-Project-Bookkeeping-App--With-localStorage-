// İŞ MANTIĞI KATMANI: Bilanço, vergi ve KDV hesapları.
// Sadece hesaplar ve sayısal bir rapor nesnesi döndürür; HTML üretmez.
import { TRANSACTION_TYPES, TAX_RATE } from "../config.js";

const sum = (list, field) => list.reduce((total, t) => total + t[field], 0);

export const ReportService = {
  buildReport(transactions) {
    const incomes = transactions.filter((t) => t.type === TRANSACTION_TYPES.INCOME);
    const expenses = transactions.filter((t) => t.type === TRANSACTION_TYPES.EXPENSE);

    const totalIncomeWithKDV = sum(incomes, "totalAmount");
    const totalExpenseWithKDV = sum(expenses, "totalAmount");
    const totalIncomeNotKDV = sum(incomes, "amount");
    const totalExpenseNotKDV = sum(expenses, "amount");
    const totalIncomeKDV = sum(incomes, "kdvCalculated");
    const totalExpenseKDV = sum(expenses, "kdvCalculated");

    // Vergi matrahı (KDV hariç net kâr)
    const netProfit = totalIncomeNotKDV - totalExpenseNotKDV;
    const taxAmount = netProfit > 0 ? netProfit * TAX_RATE : 0;

    // KDV: hesaplanan - indirilecek
    const payableKDV = totalIncomeKDV - totalExpenseKDV;

    return {
      incomes,
      expenses,
      totalIncomeWithKDV,
      totalExpenseWithKDV,
      balanceWithKDV: totalIncomeWithKDV - totalExpenseWithKDV,
      totalIncomeNotKDV,
      totalExpenseNotKDV,
      netProfit,
      taxAmount,
      totalIncomeKDV,
      totalExpenseKDV,
      payableKDV
    };
  }
};