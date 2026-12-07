# TR
# 📊 Ön Muhasebe Uygulaması

Tarayıcıda çalışan, framework kullanmayan, **katmanlı mimari** ile geliştirilmiş basit bir ön muhasebe uygulaması. Gelir ve giderlerinizi kaydedin, KDV ve vergi hesaplarını içeren bilançoyu anında görün. Tüm veriler tarayıcınızın `localStorage` alanında saklanır; sunucu veya veritabanı gerekmez.

## ✨ Özellikler

- 🔐 Şifre ile giriş (ilk açılışta şifre oluşturma, şifre SHA-256 ile hash'lenerek saklanır)
- ➕ Gelir ekleme (sabit %20 KDV ile otomatik hesaplama)
- ➖ Gider ekleme (KDV oranı kullanıcı tarafından girilir)
- 📋 Gelir ve gider tablolarıyla bilanço görüntüleme
- 🧮 Otomatik hesaplamalar:
  - KDV dahil / KDV hariç toplamlar
  - Vergi matrahı ve ödenecek vergi (%20)
  - Ödenecek veya devreden KDV
- 🛡️ Kullanıcı girdilerinde XSS koruması (HTML kaçışlama)
- 📱 Mobil uyumlu arayüz

## 🛠️ Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript (ES Modules, bağımlılık yok)
- Web Crypto API (şifre hash'leme)
- localStorage (veri saklama)

## 🏗️ Mimari

Proje, sorumlulukların birbirinden ayrıldığı katmanlı bir yapıya sahiptir. Akış tek yönlüdür:

```
UI (main.js + ui/)  →  Service (services/)  →  Repository (repositories/)  →  localStorage
```

| Katman | Klasör | Sorumluluk |
|---|---|---|
| **Sunum (UI)** | `ui/`, `main.js` | DOM okuma/yazma, ekran geçişi, HTML üretimi, `alert` mesajları |
| **İş Mantığı (Service)** | `services/` | Doğrulama, KDV/vergi hesapları, giriş kuralları. DOM ve `localStorage` bilmez |
| **Veri Erişimi (Repository)** | `repositories/` | Sadece `localStorage` okuma/yazma |
| **Model** | `models/` | İşlem (gelir/gider) nesnesinin yapısı |
| **Yapılandırma** | `config.js` | Sabitler (KDV oranı, vergi oranı, storage anahtarları) |

## 📁 Proje Yapısı

```
muhasebe/
├── index.html
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        ├── main.js                        # Giriş noktası, olay bağlama
        ├── config.js                      # Sabitler
        ├── models/
        │   └── transaction.js             # İşlem modeli
        ├── repositories/
        │   ├── transactionRepository.js   # İşlem verisi (localStorage)
        │   └── authRepository.js          # Şifre verisi (localStorage)
        ├── services/
        │   ├── authService.js             # Giriş / şifre kuralları
        │   ├── transactionService.js      # Gelir-gider oluşturma, KDV hesabı
        │   └── reportService.js           # Bilanço, vergi ve KDV raporu
        └── ui/
            ├── screenManager.js           # Ekran geçişleri
            ├── forms.js                   # Form okuma / temizleme
            ├── balanceView.js             # Bilanço HTML çıktısı
            └── escapeHtml.js              # XSS koruması
```

## 🚀 Kurulum ve Çalıştırma

Uygulama **ES Modules** kullandığı için `index.html` dosyasını `file://` ile doğrudan açmak çalışmaz. Küçük bir yerel sunucu üzerinden açın.

1. Projeyi klonlayın:

   ```bash
   git clone https://github.com/<kullanici-adi>/<repo-adi>.git
   cd <repo-adi>
   ```

2. Yerel sunucuyu başlatın (aşağıdakilerden biri yeterli):

   ```bash
   # Python
   python -m http.server 8000

   # Node.js
   npx serve .
   ```

   Ya da VS Code'da **Live Server** eklentisi ile `index.html` dosyasını açın.

3. Tarayıcıda `http://localhost:8000` adresine gidin.

## 📖 Kullanım

1. **İlk açılış:** Bir şifre belirleyin. Sonraki girişlerde aynı şifreyi kullanın.
2. **Gelir Ekle:** Kategori, tutar (KDV hariç) ve tarih zorunludur. Açıklama alanları isteğe bağlıdır. KDV otomatik olarak %20 uygulanır.
3. **Gider Ekle:** Kategori, tutar (KDV hariç) ve tarih zorunludur. KDV oranını (ör. 10, 20) siz girersiniz; boş bırakılırsa 0 kabul edilir.
4. **Bilanço Göster:** Tüm gelir ve giderleri tablolar halinde ve genel özetle görüntüler.

## 🧮 Hesaplama Kuralları

| Hesap | Formül |
|---|---|
| KDV tutarı | `tutar × KDV oranı / 100` |
| KDV dahil tutar | `tutar + KDV tutarı` |
| Vergi matrahı | `Toplam gelir (KDV hariç) − Toplam gider (KDV hariç)` |
| Ödenecek vergi | Matrah > 0 ise `matrah × %20`, değilse 0 |
| Ödenecek KDV | `Gelir KDV toplamı − Gider KDV toplamı` (sonuç ≤ 0 ise "Devreden KDV") |

> Bu oranlar `assets/js/config.js` dosyasından değiştirilebilir.

## 💾 Veri Saklama

Veriler tarayıcının `localStorage` alanında şu anahtarlarla tutulur:

- `transactions` → Gelir/gider kayıtları (JSON)
- `password` → SHA-256 ile hash'lenmiş şifre

Veriler **yalnızca kullandığınız tarayıcı ve cihazda** bulunur. Tarayıcı verilerini temizlemek tüm kayıtları siler.

## ⚠️ Güvenlik Notu

Şifre ekranı tamamen istemci tarafında çalışır; hash değeri de aynı tarayıcıda saklanır. Bu nedenle bu yapı **gerçek bir güvenlik sağlamaz**, yalnızca basit bir giriş kapısıdır. Hassas finansal verileri bu uygulamada saklamayın.

## 🗺️ Yol Haritası

- [ ] Kayıt silme ve düzenleme
- [ ] Tarih aralığına göre filtreleme
- [ ] Verileri CSV/PDF olarak dışa aktarma
- [ ] Kuruş cinsinden tam sayı ile para hesabı
- [ ] Birim testleri (service katmanı için)
- [ ] Koyu tema

## 📄 Lisans

Bu proje [MIT](LICENSE) lisansı ile dağıtılmaktadır.




# EN
# 📊 Bookkeeping App (Ön Muhasebe Uygulaması)

A simple bookkeeping application that runs in the browser, built without any framework and structured with a **layered architecture**. Record your income and expenses and instantly view a balance sheet that includes VAT (KDV) and tax calculations. All data is stored in your browser's `localStorage`; no server or database is required.

> **Note:** The application interface is in Turkish, and the VAT/tax rules follow the Turkish system (KDV).

## ✨ Features

- 🔐 Password login (password is created on first launch and stored as a SHA-256 hash)
- ➕ Add income (VAT is calculated automatically at a fixed 20%)
- ➖ Add expenses (VAT rate is entered by the user)
- 📋 Balance sheet with separate income and expense tables
- 🧮 Automatic calculations:
  - Totals with and without VAT
  - Tax base and payable tax (20%)
  - Payable or carried-forward VAT
- 🛡️ XSS protection for user input (HTML escaping)
- 📱 Mobile-friendly interface

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript (ES Modules, zero dependencies)
- Web Crypto API (password hashing)
- localStorage (data persistence)

## 🏗️ Architecture

The project uses a layered structure in which responsibilities are kept separate. The flow is one-directional:

```
UI (main.js + ui/)  →  Service (services/)  →  Repository (repositories/)  →  localStorage
```

| Layer | Folder | Responsibility |
|---|---|---|
| **Presentation (UI)** | `ui/`, `main.js` | Reading/writing the DOM, screen switching, HTML generation, `alert` messages |
| **Business Logic (Service)** | `services/` | Validation, VAT/tax calculations, login rules. Knows nothing about the DOM or `localStorage` |
| **Data Access (Repository)** | `repositories/` | Reading/writing `localStorage` only |
| **Model** | `models/` | Structure of a transaction (income/expense) object |
| **Configuration** | `config.js` | Constants (VAT rate, tax rate, storage keys) |

## 📁 Project Structure

```
muhasebe/
├── index.html
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        ├── main.js                        # Entry point, event binding
        ├── config.js                      # Constants
        ├── models/
        │   └── transaction.js             # Transaction model
        ├── repositories/
        │   ├── transactionRepository.js   # Transaction data (localStorage)
        │   └── authRepository.js          # Password data (localStorage)
        ├── services/
        │   ├── authService.js             # Login / password rules
        │   ├── transactionService.js      # Creating income/expense, VAT calculation
        │   └── reportService.js           # Balance, tax and VAT report
        └── ui/
            ├── screenManager.js           # Screen switching
            ├── forms.js                   # Reading / clearing forms
            ├── balanceView.js             # Balance sheet HTML output
            └── escapeHtml.js              # XSS protection
```

## 🚀 Getting Started

Because the app uses **ES Modules**, opening `index.html` directly via `file://` will not work. Serve it through a small local server instead.

1. Clone the repository:

   ```bash
   git clone https://github.com/<username>/<repo-name>.git
   cd <repo-name>
   ```

2. Start a local server (any one of the following is enough):

   ```bash
   # Python
   python -m http.server 8000

   # Node.js
   npx serve .
   ```

   Or open `index.html` with the **Live Server** extension in VS Code.

3. Open `http://localhost:8000` in your browser.

## 📖 Usage

1. **First launch:** Set a password. Use the same password for subsequent logins.
2. **Add Income:** Category, amount (excluding VAT), and date are required. Description fields are optional. A 20% VAT is applied automatically.
3. **Add Expense:** Category, amount (excluding VAT), and date are required. You enter the VAT rate yourself (e.g. 10, 20); if left empty, it is treated as 0.
4. **Show Balance:** Displays all income and expenses in tables along with an overall summary.

## 🧮 Calculation Rules

| Calculation | Formula |
|---|---|
| VAT amount | `amount × VAT rate / 100` |
| Amount including VAT | `amount + VAT amount` |
| Tax base | `Total income (excl. VAT) − Total expenses (excl. VAT)` |
| Payable tax | `tax base × 20%` if the base is positive, otherwise 0 |
| Payable VAT | `Income VAT total − Expense VAT total` (if the result is ≤ 0, it is shown as "carried-forward VAT") |

> These rates can be changed in `assets/js/config.js`.

## 💾 Data Storage

Data is stored in the browser's `localStorage` under the following keys:

- `transactions` → Income/expense records (JSON)
- `password` → SHA-256 hashed password

Data exists **only in the browser and on the device you use**. Clearing browser data deletes all records.

## ⚠️ Security Note

The login screen runs entirely on the client side, and the hash is stored in the same browser. This setup therefore **does not provide real security**; it is only a simple login gate. Do not store sensitive financial data in this application.

## 🗺️ Roadmap

- [ ] Delete and edit records
- [ ] Filter by date range
- [ ] Export data as CSV/PDF
- [ ] Money calculations using integer cents
- [ ] Unit tests (for the service layer)
- [ ] Dark theme

## 📄 License

This project is distributed under the [MIT](LICENSE) license.
