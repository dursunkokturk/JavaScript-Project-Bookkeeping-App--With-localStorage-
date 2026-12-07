// SUNUM KATMANI: Formları okuma ve temizleme

const val = (id) => document.getElementById(id).value;

export function readIncomeForm() {
  return {
    category: val("incomeCategory").trim(),
    amount: Number(val("incomeAmount")),
    date: val("incomeDate"),
    description: val("incomeDescription").trim(),
    descriptionDetail: val("incomeDescriptionDetail").trim()
  };
}

export function readExpenseForm() {
  return {
    category: val("expenseCategory").trim(),
    amount: Number(val("expenseAmount")),
    kdvRate: Number(val("expenseKdvRate")),
    date: val("expenseDate"),
    description: val("expenseDescription").trim(),
    descriptionDetail: val("expenseDescriptionDetail").trim()
  };
}

export function clearIncomeForm() {
  ["incomeCategory", "incomeAmount", "incomeDate",
    "incomeDescription", "incomeDescriptionDetail"]
    .forEach((id) => (document.getElementById(id).value = ""));
}

export function clearExpenseForm() {
  ["expenseCategory", "expenseAmount", "expenseKdvRate", "expenseDate",
    "expenseDescription", "expenseDescriptionDetail"]
    .forEach((id) => (document.getElementById(id).value = ""));
}