// SUNUM KATMANI: Rapor nesnesini HTML'e çevirir. Hesaplama yapmaz.
import { escapeHtml } from "./escapeHtml.js";

const money = (n) => n.toFixed(2);

function buildTable(label, labelClass, typeText, rows, amountHeader) {
  const body = rows.map((t) => `
        <tr>
          <td>${typeText}</td>
          <td>${escapeHtml(t.category)}</td>
          <td>${money(t.amount)}</td>
          <td>${escapeHtml(t.kdvRate)}</td>
          <td>${money(t.kdvCalculated)}</td>
          <td>${money(t.totalAmount)}</td>
          <td>${escapeHtml(t.date)}</td>
          <td>${escapeHtml(t.description)}</td>
          <td>${escapeHtml(t.descriptionDetail)}</td>
        </tr>`).join("");

  return `
    <div class="table-section">
      <div class="table-label ${labelClass}">${label}</div>
      <div class="table-scroll">
        <table class="balance-table">
          <thead>
            <tr>
              <th>Tür</th>
              <th>Kategori</th>
              <th>${amountHeader} Miktarı (KDV Hariç)</th>
              <th>KDV Oranı</th>
              <th>KDV Tutarı</th>
              <th>${amountHeader} Miktarı (KDV Dahil)</th>
              <th>Tarih</th>
              <th>Açıklama</th>
              <th>Detaylar</th>
            </tr>
          </thead>
          <tbody>${body}
          </tbody>
        </table>
      </div>
    </div>`;
}

function buildSummary(r) {
  const taxMessage = r.taxAmount > 0
    ? `${money(r.taxAmount)} TL`
    : "VERGİ ÇIKMADI (Zarar/Sıfır)";

  const kdvMessage = r.payableKDV > 0
    ? `${money(r.payableKDV)} TL`
    : "DEVREDEN KDV (Ödenecek KDV Yok)";

  return `
    <div class="summary-box">
      <h3>📊 GENEL BİLANÇO</h3>
      <hr>
      <p><strong>TOPLAM GELİR (KDV Dahil):</strong> ${money(r.totalIncomeWithKDV)} TL</p>
      <p><strong>TOPLAM GİDER (KDV Dahil):</strong> ${money(r.totalExpenseWithKDV)} TL</p>
      <p><strong>BAKİYE (KDV Dahil):</strong> ${money(r.balanceWithKDV)} TL</p>
      <hr>
      <p><strong>NET GELİR (KDV Hariç):</strong> ${money(r.totalIncomeNotKDV)} TL</p>
      <p><strong>NET GİDER (KDV Hariç):</strong> ${money(r.totalExpenseNotKDV)} TL</p>
      <p><strong>VERGİ MATRAHI:</strong> ${money(r.netProfit)} TL</p>
      <p><strong>ÖDENECEK VERGİ (%20):</strong> ${taxMessage}</p>
      <hr>
      <p><strong>GELİR KDV TOPLAMI:</strong> ${money(r.totalIncomeKDV)} TL</p>
      <p><strong>GİDER KDV TOPLAMI:</strong> ${money(r.totalExpenseKDV)} TL</p>
      <p><strong>ÖDENECEK KDV:</strong> ${kdvMessage}</p>
    </div>`;
}

export function renderBalance(report) {
  document.getElementById("output").innerHTML =
    buildTable("Gelirler", "income-label", "Gelir", report.incomes, "Gelir") +
    buildTable("Giderler", "expense-label", "Gider", report.expenses, "Gider") +
    buildSummary(report);
}