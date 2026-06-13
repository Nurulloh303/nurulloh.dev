# 2-OY — Ma'lumot Tuzilmalari va Funksiyalar

> Bu oyda ko'p ma'lumotni saqlash uchun **list, tuple, dict, set** va kodni qayta ishlatish uchun **funksiyalar**ni o'rganamiz. Bular backend'ning asosini tashkil qiladi.

---

## 📅 1-HAFTA: Ro'yxatlar (Lists)

### Dars 1.1 — List nima?

**📘 Nazariya:** List — bir nechta qiymatni bitta o'zgaruvchida saqlaydigan tartiblangan to'plam.

```python
mevalar = ["olma", "banan", "uzum"]
sonlar = [10, 20, 30, 40]
aralash = ["Ali", 25, True, 3.14]

print(mevalar[0])     # olma (birinchi element)
print(mevalar[-1])    # uzum (oxirgi element)
print(len(mevalar))   # 3
```

---

### Dars 1.2 — List elementlarini o'zgartirish

```python
mevalar = ["olma", "banan", "uzum"]
mevalar[1] = "shaftoli"       # o'zgartirish
print(mevalar)                # ['olma', 'shaftoli', 'uzum']

mevalar.append("anor")        # oxiriga qo'shish
mevalar.insert(0, "nok")      # ma'lum joyga qo'shish
mevalar.remove("uzum")        # o'chirish
oxirgi = mevalar.pop()        # oxirgini olib o'chirish
print(mevalar)
```

---

### Dars 1.3 — List metodlari va slicing

```python
sonlar = [5, 2, 8, 1, 9, 3]
sonlar.sort()                 # tartiblash [1,2,3,5,8,9]
sonlar.reverse()             # teskari
print(max(sonlar), min(sonlar), sum(sonlar))

# Slicing
print(sonlar[1:4])           # 1,2,3-indekslar
print(sonlar[:3])            # boshidan 3 ta
print(sonlar[::-1])          # teskari nusxa
```

---

### Dars 1.4 — List va sikllar

```python
mevalar = ["olma", "banan", "uzum"]

for meva in mevalar:
    print(f"Men {meva} yaxshi ko'raman")

# indeks bilan
for i, meva in enumerate(mevalar):
    print(f"{i + 1}. {meva}")
```

---

### Dars 1.5 — List Comprehension (kuchli vosita)

```python
# Oddiy usul
kvadratlar = []
for i in range(1, 6):
    kvadratlar.append(i ** 2)

# List comprehension (qisqa)
kvadratlar = [i ** 2 for i in range(1, 6)]
print(kvadratlar)            # [1, 4, 9, 16, 25]

# Shart bilan
juftlar = [i for i in range(20) if i % 2 == 0]
print(juftlar)               # [0, 2, 4, ..., 18]
```

**🚀 Mini-loyiha:** "Vazifalar ro'yxati (To-Do)" — list'ga vazifa qo'shish, o'chirish, ko'rsatish.

---

## 📅 2-HAFTA: Tuple, Set va Dictionary

### Dars 2.1 — Tuple (o'zgarmas ro'yxat)

```python
koordinata = (10, 20)        # o'zgartirib bo'lmaydi
print(koordinata[0])         # 10
# koordinata[0] = 5          # ❌ XATO!

# Bir nechta qiymat qaytarishda foydali
x, y = koordinata
print(x, y)                  # 10 20
```

---

### Dars 2.2 — Set (takrorlanmas to'plam)

```python
sonlar = {1, 2, 2, 3, 3, 3}
print(sonlar)                # {1, 2, 3} — takror o'chadi

a = {1, 2, 3}
b = {2, 3, 4}
print(a & b)                 # {2, 3} kesishma
print(a | b)                 # {1, 2, 3, 4} birlashma
print(a - b)                 # {1} ayirma
```

---

### Dars 2.3 — Dictionary (lug'at) — ENG MUHIM!

**📘 Nazariya:** `kalit: qiymat` ko'rinishida ma'lumot saqlaydi. Backend'da JSON bilan ishlaganda doim kerak bo'ladi.

```python
talaba = {
    "ism": "Ali",
    "yosh": 20,
    "fanlar": ["Math", "Python"]
}

print(talaba["ism"])         # Ali
print(talaba.get("yosh"))    # 20 (xavfsiz usul)
talaba["yosh"] = 21          # o'zgartirish
talaba["shahar"] = "Toshkent" # qo'shish
del talaba["fanlar"]         # o'chirish
```

---

### Dars 2.4 — Dictionary bilan sikllar

```python
narxlar = {"olma": 10000, "banan": 15000, "uzum": 20000}

for mahsulot in narxlar:
    print(mahsulot)                       # kalitlar

for mahsulot, narx in narxlar.items():
    print(f"{mahsulot}: {narx} so'm")     # kalit va qiymat

print(narxlar.keys())                     # barcha kalitlar
print(narxlar.values())                   # barcha qiymatlar
```

---

### Dars 2.5 — Murakkab tuzilmalar (nested)

```python
# Real backend ma'lumoti shunday ko'rinadi:
foydalanuvchilar = [
    {"ism": "Ali", "yosh": 20},
    {"ism": "Vali", "yosh": 25},
    {"ism": "Guli", "yosh": 22},
]

for u in foydalanuvchilar:
    print(f"{u['ism']} — {u['yosh']} yosh")

# Eng yoshini topish
eng_yosh = min(foydalanuvchilar, key=lambda u: u["yosh"])
print(eng_yosh["ism"])       # Ali
```

**🚀 Mini-loyiha:** "Telefon kitobchasi" — dict'da kontaktlar saqlash, qidirish, qo'shish, o'chirish.

---

## 📅 3-HAFTA: Funksiyalar (Functions)

### Dars 3.1 — Funksiya nima va nega kerak?

**📘 Nazariya:** Funksiya — ko'p marta ishlatiladigan kodni bir joyga yig'ish. "Yozdik, har joyda chaqiramiz".

```python
def salomlash():
    print("Salom!")
    print("Xush kelibsiz!")

salomlash()       # chaqirish
salomlash()       # yana chaqirish
```

---

### Dars 3.2 — Parametrlar va argumentlar

```python
def salomlash(ism):
    print(f"Salom, {ism}!")

salomlash("Ali")     # Salom, Ali!
salomlash("Vali")    # Salom, Vali!

# Bir nechta parametr
def qoshish(a, b):
    print(a + b)

qoshish(5, 3)        # 8
```

---

### Dars 3.3 — `return` (qiymat qaytarish)

**📘 Nazariya:** `print` faqat ekranga chiqaradi, `return` esa qiymatni **qaytaradi** — uni keyin ishlatish mumkin.

```python
def qoshish(a, b):
    return a + b

natija = qoshish(5, 3)
print(natija * 2)        # 16

def juftmi(son):
    return son % 2 == 0

print(juftmi(10))        # True
```

---

### Dars 3.4 — Standart qiymat va nomli argumentlar

```python
def salomlash(ism, salom="Salom"):
    print(f"{salom}, {ism}!")

salomlash("Ali")                  # Salom, Ali!
salomlash("Vali", "Assalomu alaykum")  # Assalomu alaykum, Vali!
salomlash(salom="Hayrli kun", ism="Guli")  # nomli argument
```

---

### Dars 3.5 — `*args` va `**kwargs`

```python
def yigindi(*sonlar):          # cheksiz argument
    return sum(sonlar)

print(yigindi(1, 2, 3, 4))     # 10

def malumot(**data):           # cheksiz nomli argument
    for kalit, qiymat in data.items():
        print(f"{kalit}: {qiymat}")

malumot(ism="Ali", yosh=20, shahar="Toshkent")
```

**🚀 Mini-loyiha:** "Kalkulyator funksiyalar bilan" — har bir amal alohida funksiya.

---

## 📅 4-HAFTA: Scope, Lambda va Modullar

### Dars 4.1 — O'zgaruvchi ko'rinish doirasi (Scope)

```python
global_son = 10        # global

def funksiya():
    local_son = 5      # local (faqat funksiya ichida)
    print(global_son)  # global'ni ko'radi
    print(local_son)

funksiya()
# print(local_son)     # ❌ XATO! tashqarida ko'rinmaydi
```

---

### Dars 4.2 — Lambda (anonim funksiyalar)

```python
# Oddiy funksiya
def kvadrat(x):
    return x ** 2

# Lambda bilan
kvadrat = lambda x: x ** 2
print(kvadrat(5))      # 25

# map, filter bilan
sonlar = [1, 2, 3, 4, 5]
kvadratlar = list(map(lambda x: x**2, sonlar))
juftlar = list(filter(lambda x: x % 2 == 0, sonlar))
```

---

### Dars 4.3 — Modullar (Modules)

**📘 Nazariya:** Modul — boshqa fayldagi kodni ishlatish.

```python
# Tayyor modullar
import random
import math
from datetime import datetime

print(random.randint(1, 10))
print(math.sqrt(16))         # 4.0
print(datetime.now())
```

---

### Dars 4.4 — O'z modulingizni yaratish

```python
# matematika.py fayli
def qoshish(a, b):
    return a + b

def ayirish(a, b):
    return a - b
```

```python
# main.py fayli
import matematika

print(matematika.qoshish(5, 3))   # 8

# yoki
from matematika import qoshish
print(qoshish(5, 3))
```

---

### Dars 4.5 — pip va tashqi kutubxonalar

**📘 Nazariya:** `pip` — tashqi kutubxonalarni o'rnatadi.

```bash
pip install requests
```

```python
import requests

javob = requests.get("https://api.github.com")
print(javob.status_code)     # 200
```

**🚀 4-hafta (oylik) loyiha:** **"Bank tizimi (konsol)"**
- Funksiyalar: `hisob_yaratish()`, `pul_qoshish()`, `pul_yechish()`, `balans()`
- Ma'lumotlar dict'da saqlanadi
- Menyu while sikli bilan ishlaydi

```python
hisob = {"balans": 0}

def pul_qoshish(summa):
    hisob["balans"] += summa
    return hisob["balans"]

def pul_yechish(summa):
    if summa > hisob["balans"]:
        return "Mablag' yetarli emas!"
    hisob["balans"] -= summa
    return hisob["balans"]

while True:
    print("\n1-Qo'shish 2-Yechish 3-Balans 4-Chiqish")
    tanlov = input("Tanlang: ")
    if tanlov == "1":
        s = int(input("Summa: "))
        print("Balans:", pul_qoshish(s))
    elif tanlov == "2":
        s = int(input("Summa: "))
        print(pul_yechish(s))
    elif tanlov == "3":
        print("Balans:", hisob["balans"])
    elif tanlov == "4":
        break
```

---

## ✅ 2-OY YAKUNIY TEKSHIRUV

- [ ] List, tuple, set, dict farqini bilaman
- [ ] List comprehension yoza olaman
- [ ] Dictionary bilan murakkab ma'lumot tuza olaman
- [ ] Funksiya yozib, `return` ishlata olaman
- [ ] `*args`, `**kwargs` ni tushunaman
- [ ] Lambda, map, filter bilan ishlay olaman
- [ ] Modul yaratib, `pip` bilan kutubxona o'rnata olaman

➡️ Keyingi oy: [`03-oy-python-oop.md`](./03-oy-python-oop.md)
