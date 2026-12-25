# Shredith web sitesi

Oyunun tanıtım, destek, gizlilik, kullanım şartları ve KVKK sayfaları. Dört dil: İngilizce (kök), `tr/`, `es/`, `de/`.

- `ayarlar.json`: yayıncı adı, destek e-postası, site adresi, App Store bağlantısı, yürürlük tarihi
- `metin.mjs`: bütün sözler, `sart.mjs`: kullanım şartları
- `node kur.mjs`: sayfaları `docs/` klasörüne kurar
- `node sahne.mjs`: ana sayfadaki karanlık sahneyi çizer (yanında Shredder projesi ister), gözlerin yerini `gozler.json` tutar

Yayımlamak: GitHub'da Settings > Pages > Deploy from a branch, `main` ve `/docs`.

Logodaki yazı Metal Mania'dan türetildi, SIL Open Font License (`docs/font/OFL.txt`).
