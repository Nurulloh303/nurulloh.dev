# 4-OY — Advanced Python (Professional Daraja)

> Bu oyda professional Python dasturchisi biladigan mavzularni o'rganamiz: fayllar bilan ishlash, xatolarni boshqarish, dekoratorlar, generatorlar, virtual muhit, testlash va async. Bu oydan keyin Python'ni "bilaman" deya olasiz.

---

## 📅 1-HAFTA: Fayllar va Xatolarni Boshqarish

### Dars 1.1 — Fayl o'qish

```python
# To'liq o'qish
with open("matn.txt", "r", encoding="utf-8") as f:
    mazmun = f.read()
    print(mazmun)

# Qatorma-qator
with open("matn.txt", "r", encoding="utf-8") as f:
    for qator in f:
        print(qator.strip())
```

`with` — fayl avtomatik yopiladi (eng to'g'ri usul).

---

### Dars 1.2 — Faylga yozish

```python
# Yangidan yozish (eski mazmun o'chadi)
with open("natija.txt", "w", encoding="utf-8") as f:
    f.write("Birinchi qator\n")
    f.write("Ikkinchi qator\n")

# Oxiriga qo'shish (append)
with open("natija.txt", "a", encoding="utf-8") as f:
    f.write("Yangi qator\n")
```

---

### Dars 1.3 — JSON bilan ishlash (BACKEND'da juda muhim!)

```python
import json

# Python -> JSON (faylga saqlash)
data = {"ism": "Ali", "yosh": 20, "fanlar": ["Math", "Python"]}
with open("data.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=4)

# JSON -> Python (fayldan o'qish)
with open("data.json", "r", encoding="utf-8") as f:
    yuklangan = json.load(f)
print(yuklangan["ism"])      # Ali

# Matn <-> JSON
matn = json.dumps(data)       # dict -> str
qayta = json.loads(matn)      # str -> dict
```

---

### Dars 1.4 — Xatolarni boshqarish (try/except)

```python
try:
    son = int(input("Son kiriting: "))
    natija = 10 / son
    print(natija)
except ValueError:
    print("Bu son emas!")
except ZeroDivisionError:
    print("Nolga bo'lib bo'lmaydi!")
except Exception as e:
    print(f"Xato yuz berdi: {e}")
else:
    print("Hammasi joyida")     # xato bo'lmasa
finally:
    print("Bu doim ishlaydi")   # har doim
```

---

### Dars 1.5 — O'z xatolaringizni yaratish (raise)

```python
class YoshXatosi(Exception):
    pass

def royxatdan_otish(yosh):
    if yosh < 18:
        raise YoshXatosi("18 yoshdan kichik!")
    return "Ro'yxatdan o'tdingiz"

try:
    print(royxatdan_otish(15))
except YoshXatosi as e:
    print(f"Xato: {e}")
```

**🚀 Mini-loyiha:** "Eslatmalar (Notes)" — eslatmalarni JSON faylga saqlash, o'qish, o'chirish.

---

## 📅 2-HAFTA: Dekoratorlar va Generatorlar

### Dars 2.1 — Funksiya — birinchi darajali obyekt

```python
def salomlash():
    return "Salom!"

funk = salomlash       # funksiyani o'zgaruvchiga
print(funk())          # Salom!

# Funksiyani argument sifatida
def bajar(f):
    print(f())

bajar(salomlash)       # Salom!
```

---

### Dars 2.2 — Dekorator nima?

**📘 Nazariya:** Dekorator — funksiyaga qo'shimcha imkoniyat "o'rab" beradi, asl kodni o'zgartirmasdan.

```python
def log_qil(funk):
    def ichki(*args, **kwargs):
        print(f"{funk.__name__} chaqirildi")
        natija = funk(*args, **kwargs)
        print(f"{funk.__name__} tugadi")
        return natija
    return ichki

@log_qil
def qoshish(a, b):
    return a + b

print(qoshish(5, 3))
# qoshish chaqirildi
# qoshish tugadi
# 8
```

---

### Dars 2.3 — Amaliy dekoratorlar (vaqt o'lchash)

```python
import time

def vaqt_olch(funk):
    def ichki(*args, **kwargs):
        boshi = time.time()
        natija = funk(*args, **kwargs)
        print(f"Vaqt: {time.time() - boshi:.4f} s")
        return natija
    return ichki

@vaqt_olch
def sekin_funksiya():
    time.sleep(1)
    return "Tugadi"

sekin_funksiya()
```

> Django'da `@login_required`, `@cache` kabi dekoratorlarni ko'p ishlatasiz!

---

### Dars 2.4 — Generatorlar (yield)

**📘 Nazariya:** Generator — barcha qiymatni xotirada saqlamasdan, birma-bir "ishlab chiqaradi". Katta ma'lumotlar uchun tejamkor.

```python
def sonlar(n):
    for i in range(n):
        yield i        # return emas, yield!

gen = sonlar(5)
for son in gen:
    print(son)         # 0 1 2 3 4

# Cheksiz generator
def cheksiz():
    son = 0
    while True:
        yield son
        son += 1
```

---

### Dars 2.5 — Generator expression va `itertools`

```python
# Generator expression (list comprehension'ga o'xshash, lekin tejamkor)
kvadratlar = (x**2 for x in range(1000000))
print(next(kvadratlar))    # 0
print(next(kvadratlar))    # 1

import itertools
for kombinatsiya in itertools.combinations(["A", "B", "C"], 2):
    print(kombinatsiya)    # (A,B) (A,C) (B,C)
```

**🚀 Mini-loyiha:** "Loglovchi dekorator" — har bir funksiya chaqiruvini faylga yozadigan dekorator.

---

## 📅 3-HAFTA: Virtual Muhit, Paketlar va Testlash

### Dars 3.1 — Virtual muhit (venv) — JUDA MUHIM!

**📘 Nazariya:** Har bir loyiha o'z kutubxonalariga ega bo'lishi kerak. `venv` shu uchun kerak.

```bash
# Yaratish
python -m venv venv

# Faollashtirish
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# O'rnatilgan kutubxonalarni ko'rish
pip list

# Faolsizlantirish
deactivate
```

---

### Dars 3.2 — requirements.txt

```bash
# Loyiha kutubxonalarini saqlash
pip freeze > requirements.txt

# Boshqa kompyuterda o'rnatish
pip install -r requirements.txt
```

`requirements.txt` namunasi:
```
requests==2.31.0
django==5.0.1
```

---

### Dars 3.3 — Loyiha tuzilmasi va `__name__`

```python
def main():
    print("Asosiy dastur")

if __name__ == "__main__":
    main()       # faqat to'g'ridan-to'g'ri ishga tushganda
```

To'g'ri loyiha tuzilmasi:
```
loyiha/
├── venv/
├── src/
│   ├── __init__.py
│   ├── main.py
│   └── utils.py
├── tests/
├── requirements.txt
└── README.md
```

---

### Dars 3.4 — Testlash (pytest)

```bash
pip install pytest
```

```python
# matematika.py
def qoshish(a, b):
    return a + b

# test_matematika.py
from matematika import qoshish

def test_qoshish():
    assert qoshish(2, 3) == 5
    assert qoshish(-1, 1) == 0
    assert qoshish(0, 0) == 0
```

```bash
pytest          # barcha testlarni ishga tushirish
```

---

### Dars 3.5 — Type Hints (tip ishoralari)

```python
def salomlash(ism: str) -> str:
    return f"Salom, {ism}"

def qoshish(a: int, b: int) -> int:
    return a + b

from typing import List, Dict, Optional

def ismlar_royxati() -> List[str]:
    return ["Ali", "Vali"]

def foydalanuvchi(id: int) -> Optional[Dict]:
    return None
```

> Django va DRF'da type hints professional kod yozishda yordam beradi.

**🚀 Mini-loyiha:** "Test bilan kalkulyator" — funksiyalar + ularga pytest testlari.

---

## 📅 4-HAFTA: API, Async va Yakuniy Loyiha

### Dars 4.1 — `requests` bilan API'dan ma'lumot olish

```python
import requests

javob = requests.get("https://jsonplaceholder.typicode.com/users")
print(javob.status_code)       # 200
foydalanuvchilar = javob.json()
for u in foydalanuvchilar:
    print(u["name"], u["email"])

# POST so'rov (ma'lumot yuborish)
yangi = {"title": "Test", "body": "Salom"}
javob = requests.post("https://jsonplaceholder.typicode.com/posts", json=yangi)
print(javob.json())
```

---

### Dars 4.2 — datetime bilan ishlash

```python
from datetime import datetime, timedelta

hozir = datetime.now()
print(hozir.strftime("%d-%m-%Y %H:%M"))

# 7 kun keyin
keyin = hozir + timedelta(days=7)
print(keyin.date())

# Matndan sanaga
sana = datetime.strptime("2024-01-15", "%Y-%m-%d")
```

---

### Dars 4.3 — Async asoslari (kelajak uchun)

**📘 Nazariya:** Async — bir vaqtning o'zida bir nechta vazifani kutmasdan bajarish.

```python
import asyncio

async def vazifa(nom, vaqt):
    print(f"{nom} boshlandi")
    await asyncio.sleep(vaqt)
    print(f"{nom} tugadi")

async def main():
    await asyncio.gather(
        vazifa("A", 2),
        vazifa("B", 1),
    )

asyncio.run(main())
```

---

### Dars 4.4 — Regular Expressions (regex)

```python
import re

matn = "Mening raqamim: 998901234567"
raqam = re.findall(r"\d+", matn)
print(raqam)                   # ['998901234567']

# Email tekshirish
email = "test@example.com"
if re.match(r"^[\w.]+@[\w]+\.[a-z]+$", email):
    print("To'g'ri email")
```

---

### Dars 4.5 — Kodni toza yozish (Clean Code)

- ✅ Mazmunli nomlar (`foydalanuvchi_yoshi`, `x` emas)
- ✅ Funksiyalar bitta vazifani bajarsin
- ✅ Takrorlanmang (DRY — Don't Repeat Yourself)
- ✅ Izohlar — "nima"ni emas, "nega"ni tushuntirsin
- ✅ PEP8 standartiga amal qiling (`black` formatter)

```bash
pip install black
black .          # kodni avtomatik formatlash
```

**🚀 4-hafta (oylik) loyiha:** **"Ob-havo CLI ilovasi"**
- API'dan ob-havo ma'lumotini olish (`requests`)
- Foydalanuvchidan shahar so'rash
- Natijani chiroyli ko'rsatish
- Tarixни JSON faylga saqlash
- Xatolarni boshqarish (`try/except`)
- venv + requirements.txt + testlar bilan

```python
import requests
import json

def ob_havo(shahar):
    try:
        url = f"https://wttr.in/{shahar}?format=j1"
        javob = requests.get(url, timeout=10)
        javob.raise_for_status()
        data = javob.json()
        harorat = data["current_condition"][0]["temp_C"]
        return f"{shahar}: {harorat}°C"
    except requests.RequestException:
        return "Ma'lumot olishda xato"

shahar = input("Shahar: ")
print(ob_havo(shahar))
```

---

## ✅ 4-OY YAKUNIY TEKSHIRUV (PYTHON YAKUNI!)

- [ ] Fayllar va JSON bilan ishlay olaman
- [ ] try/except bilan xatolarni boshqaraman
- [ ] Dekorator yoza olaman
- [ ] Generator va `yield` ni tushunaman
- [ ] venv va requirements.txt bilan ishlay olaman
- [ ] pytest bilan test yoza olaman
- [ ] requests bilan API'dan ma'lumot ola olaman
- [ ] Type hints va clean code printsiplarini bilaman

🎉 **TABRIKLAYMIZ! Siz Python'ni o'rgandingiz! Endi ma'lumotlar bazasiga o'tamiz.**

➡️ Keyingi oy: [`05-oy-sql-postgresql.md`](./05-oy-sql-postgresql.md)
