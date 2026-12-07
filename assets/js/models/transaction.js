// MODEL KATMANI: Bir işlemin (gelir/gider) yapısı tek yerde tanımlanır.

export function createTransaction({
  type,
  category,
  amount,
  kdvRate,
  kdvCalculated,
  totalAmount,
  date,
  description = "",
  descriptionDetail = ""
}) {
  return {
    id: Date.now(),
    type,
    category,
    amount,
    kdvRate,
    kdvCalculated,
    totalAmount,
    date,
    description,
    descriptionDetail
  };
}