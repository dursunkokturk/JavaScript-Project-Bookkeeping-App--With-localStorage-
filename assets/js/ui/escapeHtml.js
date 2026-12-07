// SUNUM KATMANI: Kullanıcı girdisini innerHTML'e basmadan önce kaçışlar (XSS koruması)

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}