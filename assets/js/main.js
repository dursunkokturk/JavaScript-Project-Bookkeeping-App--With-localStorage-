// GİRİŞ NOKTASI: Katmanları birbirine bağlar ve olayları dinler.
import { AuthService } from "./services/authService.js";
import { TransactionService } from "./services/transactionService.js";
import { ReportService } from "./services/reportService.js";
import { showScreen } from "./ui/screenManager.js";
import {
  readIncomeForm, readExpenseForm, clearIncomeForm, clearExpenseForm
} from "./ui/forms.js";
import { renderBalance } from "./ui/balanceView.js";

// ---------- Giriş ----------
async function handleLogin() {
  const input = document.getElementById("passwordInput").value;
  const result = await AuthService.login(input);

  if (!result.ok) {
    alert(result.message);
    document.getElementById("passwordInput").value = "";
    return;
  }

  alert(result.created ? "Şifre Oluşturuldu" : "Giriş Başarılı! Hoş Geldiniz");
  document.getElementById("passwordInput").value = "";
  showScreen("menuScreen");
}

// ---------- Gelir / Gider ----------
function handleAddIncome() {
  try {
    TransactionService.addIncome(readIncomeForm());
    alert("Gelir başarıyla eklendi!");
    clearIncomeForm();
    showScreen("menuScreen");
  } catch (error) {
    alert(error.message);
  }
}

function handleAddExpense() {
  try {
    TransactionService.addExpense(readExpenseForm());
    alert("Gider Başarıyla Eklendi!");
    clearExpenseForm();
    showScreen("menuScreen");
  } catch (error) {
    alert(error.message);
  }
}

// ---------- Bilanço ----------
function handleShowBalance() {
  const transactions = TransactionService.getAll();

  if (transactions.length === 0) {
    alert("Henüz Hiç Kayıt Bulunmamaktadır.");
    return;
  }

  renderBalance(ReportService.buildReport(transactions));
  showScreen("balanceScreen");
}

// ---------- Olay bağlama ----------
function bindEvents() {
  document.getElementById("loginBtn").addEventListener("click", handleLogin);
  document.getElementById("passwordInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleLogin();
  });

  document.getElementById("saveIncomeBtn").addEventListener("click", handleAddIncome);
  document.getElementById("saveExpenseBtn").addEventListener("click", handleAddExpense);
  document.getElementById("showBalanceBtn").addEventListener("click", handleShowBalance);

  // data-screen özelliği olan tüm butonlar ekran geçişi yapar
  document.querySelectorAll("[data-screen]").forEach((btn) => {
    btn.addEventListener("click", () => showScreen(btn.dataset.screen));
  });
}

// ---------- Başlangıç ----------
function init() {
  bindEvents();
  showScreen("loginScreen");

  if (!AuthService.hasPassword()) {
    alert("Hoş Geldiniz Uygulamayı Kullanmak İçin Lütfen Şifre Oluşturun");
  }
}

init();