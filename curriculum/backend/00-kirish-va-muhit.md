# 00 — Kirish va Muhitni Sozlash

> Bu — kursning eng birinchi qadami. Bu yerda **Backend nima**, **dasturlash qanday ishlaydi** va **kompyuterimizni darsga qanday tayyorlash** kerakligini 0 dan o'rganamiz.

---

## 🎯 Maqsad

- Backend va Frontend o'rtasidagi farqni tushunish
- Python o'rnatish
- VS Code o'rnatish va sozlash
- Git va GitHub bilan tanishish
- Birinchi "Hello, World!" dasturini ishga tushirish

---

## 📘 1. Backend nima?

Veb-sayt yoki ilova ikki qismdan iborat:

- **Frontend (oldingi qism)** — foydalanuvchi **ko'radigan** qism. Tugmalar, ranglar, matnlar. (HTML, CSS, JavaScript)
- **Backend (orqa qism)** — foydalanuvchi **ko'rmaydigan** qism. Ma'lumotlarni saqlash, hisob-kitob, xavfsizlik, mantiq.

**Oddiy misol — Restoran:**

| Restoran | Veb-sayt |
|----------|----------|
| Zal, stol, menyu (mijoz ko'radi) | Frontend |
| Oshxona, oshpaz, omborxona (mijoz ko'rmaydi) | Backend |
| Mahsulotlar saqlanadigan ombor | Ma'lumotlar bazasi (Database) |

Biz bu kursda **oshxonani** — ya'ni Backend'ni o'rganamiz: Python tilida mantiqni yozamiz, PostgreSQL'da ma'lumotlarni saqlaymiz, Django bilan butun "oshxonani" tashkil qilamiz.

---

## 📘 2. Nega Python?

- 🟢 **Eng oson o'rganiladigan** til — sintaksisi inson tiliga yaqin
- 🟢 Dunyodagi eng mashhur tillardan biri
- 🟢 Django, Flask, FastAPI kabi kuchli backend freymvorklar
- 🟢 Sun'iy intellekt, data science'da ham ishlatiladi
- 🟢 Katta jamoa va ko'p ish o'rinlari

---

## 💻 3. Python o'rnatish

### Windows uchun
1. [python.org/downloads](https://www.python.org/downloads/) saytiga kiring
2. **Download Python 3.12+** tugmasini bosing
3. O'rnatishda **"Add Python to PATH"** katagiga ✅ belgi qo'ying (juda muhim!)
4. **Install Now** bosing

### macOS uchun
```bash
# Homebrew o'rnatilgan bo'lsa:
brew install python
```

### Linux (Ubuntu) uchun
```bash
sudo apt update
sudo apt install python3 python3-pip python3-venv
```

### Tekshirish
Terminal (yoki CMD) oching va yozing:
```bash
python --version
# yoki
python3 --version
```
Natija: `Python 3.12.x` chiqsa — muvaffaqiyatli o'rnatildi! 🎉

---

## 💻 4. VS Code o'rnatish

VS Code — bu kod yozadigan dastur (muharrir).

1. [code.visualstudio.com](https://code.visualstudio.com/) dan yuklab oling
2. O'rnating
3. Kerakli kengaytmalarni (Extensions) o'rnating:
   - **Python** (Microsoft tomonidan)
   - **Pylance**
   - **Black Formatter** (kodni chiroyli qiladi)

---

## 💻 5. Birinchi Dastur

1. Kompyuterda `python-darslar` nomli papka yarating
2. VS Code'da bu papkani oching (`File → Open Folder`)
3. `hello.py` nomli fayl yarating
4. Ichiga yozing:

```python
print("Salom, dunyo!")
print("Men Backend Developer bo'laman!")
```

5. Terminalni oching (`Terminal → New Terminal`) va ishga tushiring:

```bash
python hello.py
```

Natija:
```
Salom, dunyo!
Men Backend Developer bo'laman!
```

🎉 **Tabriklaymiz! Siz birinchi dasturingizni yozdingiz!**

---

## 💻 6. Git va GitHub bilan tanishish

**Git** — kodni saqlash va versiyalarini nazorat qilish vositasi.
**GitHub** — kodni internetda saqlash sayti (portfolio uchun ham kerak).

### Git o'rnatish
- Windows: [git-scm.com](https://git-scm.com/) dan yuklang
- macOS: `brew install git`
- Linux: `sudo apt install git`

### Sozlash (bir marta)
```bash
git config --global user.name "Ismingiz"
git config --global user.email "email@example.com"
```

### Asosiy buyruqlar (hozircha yodlab qo'ying, keyin chuqurroq o'rganamiz)
```bash
git init                 # loyihada git'ni boshlash
git add .                # o'zgarishlarni qo'shish
git commit -m "izoh"     # o'zgarishlarni saqlash
git push                 # GitHub'ga yuklash
```

---

## ⚠️ Tez-tez Uchraydigan Xatolar

| Xato | Sabab | Yechim |
|------|-------|--------|
| `python is not recognized` | PATH'ga qo'shilmagan | Python'ni qayta o'rnatib "Add to PATH" belgilang |
| `SyntaxError` | Kodda imlo xatosi | Qavslar, qo'shtirnoqlarni tekshiring |
| Terminal ishlamayapti | Noto'g'ri papkada | `cd` bilan kerakli papkaga o'ting |

---

## ✍️ Amaliyot (Uy vazifasi)

1. Python, VS Code va Git'ni o'rnatib, `--version` bilan tekshiring
2. O'zingiz haqingizda 5 ta `print()` yozadigan `about_me.py` faylini yarating
3. GitHub akkaunt oching va birinchi repozitoriya yarating
4. `hello.py` faylini GitHub'ga yuklang

---

## ✅ Yakuniy Tekshiruv

- [ ] Python o'rnatilgan va ishlayapti
- [ ] VS Code o'rnatilgan, Python extension qo'shilgan
- [ ] Birinchi `print()` dasturi ishga tushdi
- [ ] Git o'rnatilgan va sozlangan
- [ ] GitHub akkaunti yaratilgan

> Hammasi tayyor bo'lsa — **1-oyga** o'tamiz! ➡️ [`01-oy-python-asoslari.md`](./01-oy-python-asoslari.md)
