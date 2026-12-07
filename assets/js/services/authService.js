// İŞ MANTIĞI KATMANI: Giriş / şifre oluşturma kuralları.
// DOM bilmez, alert kullanmaz; sonuç nesnesi döndürür.
import { AuthRepository } from "../repositories/authRepository.js";

// SHA-256 özeti (şifre düz metin saklanmasın diye)
async function hashText(text) {
  const data = new TextEncoder().encode(text);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const isHash = (value) => /^[a-f0-9]{64}$/.test(value);

export const AuthService = {
  hasPassword() {
    return Boolean(AuthRepository.getPassword());
  },

  // Dönüş: { ok: boolean, created?: boolean, message?: string }
  async login(input) {
    if (!input) {
      return { ok: false, message: "Şifre Boş Bırakılamaz! Lütfen Tekrar Deneyiniz" };
    }

    const stored = AuthRepository.getPassword();
    const inputHash = await hashText(input);

    // İlk kullanım: şifre oluştur
    if (!stored) {
      AuthRepository.setPassword(inputHash);
      return { ok: true, created: true };
    }

    // Eski sürümden kalan düz metin şifre varsa doğrula ve hash'e dönüştür
    if (!isHash(stored)) {
      if (input === stored) {
        AuthRepository.setPassword(inputHash);
        return { ok: true };
      }
      return { ok: false, message: "Hatalı Şifre! Tekrar Deneyiniz" };
    }

    if (inputHash === stored) {
      return { ok: true };
    }
    return { ok: false, message: "Hatalı Şifre! Tekrar Deneyiniz" };
  }
};