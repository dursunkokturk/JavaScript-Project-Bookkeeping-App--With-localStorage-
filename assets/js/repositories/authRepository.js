// VERİ ERİŞİM KATMANI: Şifre saklama işlemleri
import { STORAGE_KEYS } from "../config.js";

export const AuthRepository = {
  getPassword() {
    return localStorage.getItem(STORAGE_KEYS.PASSWORD);
  },

  setPassword(value) {
    localStorage.setItem(STORAGE_KEYS.PASSWORD, value);
  }
};