# 1-OY — Python Asoslari

> Bu oyda Python tilining **eng asosiy g'ishtlarini** o'rganamiz: o'zgaruvchilar, ma'lumot turlari, shartlar va sikllar. Oy oxirida konsol dasturlarini bemalol yoza olasiz.

**Oy davomida 4 ta hafta, har hafta 5 dars.**

---

## 📅 1-HAFTA: O'zgaruvchilar va Ma'lumot Turlari

### Dars 1.1 — `print()` va Izohlar

**🎯 Maqsad:** Ekranga ma'lumot chiqarish va kodga izoh yozishni o'rganish.

**📘 Nazariya:**
`print()` — ekranga matn yoki son chiqaradi. Izoh (`#`) — kompyuter o'qimaydigan, faqat odam uchun yozilgan tushuntirish.

```python
print("Salom!")          # ekranga Salom! chiqaradi
print(2024)              # son chiqaradi
print("A", "B", "C")     # Salom A B C

# Bu izoh — kod ishlamaydi, faqat tushuntirish uchun
print("Izohlar # bilan boshlanadi")
```

**✍️ Amaliyot:** O'zingiz haqingizda 3 ta ma'lumotni `print()` qiling.

---

### Dars 1.2 — O'zgaruvchilar (Variables)

**🎯 Maqsad:** Ma'lumotni xotirada saqlashni o'rganish.

**📘 Nazariya:**
O'zgaruvchi — bu ma'lumotni saqlaydigan "quti". Unga nom beramiz va qiymat saqlaymiz.

```python
ism = "Ali"
yosh = 20
boy = 1.75
talaba = True

print(ism)        # Ali
print(yosh)       # 20
```

**Nomlash qoidalari:**
- Faqat harf, raqam va `_` ishlatiladi
- Raqam bilan boshlanmaydi (`2name` ❌)
- Bo'sh joy bo'lmaydi (`my name` ❌ → `my_name` ✅)
- Mazmunli nom bering (`x` ❌ → `foydalanuvchi_yoshi` ✅)

**✍️ Amaliyot:** 5 ta o'zgaruvchi yaratib, ularni `print()` qiling.

---

### Dars 1.3 — Ma'lumot Turlari (Data Types)

**📘 Nazariya:** Python'da asosiy turlar:

| Tur | Nomi | Misol |
|-----|------|-------|
| `str` | Matn (string) | `"Salom"` |
| `int` | Butun son | `42` |
| `float` | Kasr son | `3.14` |
| `bool` | Mantiqiy | `True` / `False` |

```python
ism = "Ali"          # str
yosh = 20            # int
narx = 19.99         # float
faol = True          # bool

print(type(ism))     # <class 'str'>
print(type(yosh))    # <class 'int'>
```

`type()` — qiymatning turini ko'rsatadi.

---

### Dars 1.4 — Tiplar Konvertatsiyasi (Type Casting)

**📘 Nazariya:** Bir turdan boshqasiga o'tkazish.

```python
son = "10"           # bu MATN, son emas!
son = int(son)       # endi son
print(son + 5)       # 15

yosh = 25
matn = str(yosh)     # "25"
print("Yoshim: " + matn)

narx = float("19.99")  # 19.99
```

**⚠️ Eng ko'p uchraydigan xato:**
```python
print("10" + 5)   # ❌ XATO! matn va sonni qo'shib bo'lmaydi
print(int("10") + 5)  # ✅ 15
```

---

### Dars 1.5 — Foydalanuvchidan ma'lumot olish: `input()`

**📘 Nazariya:** `input()` foydalanuvchidan ma'lumot so'raydi. **Doim matn (`str`) qaytaradi!**

```python
ism = input("Ismingiz: ")
print("Salom, " + ism + "!")

yosh = input("Yoshingiz: ")
yosh = int(yosh)            # matnni songa o'tkazamiz
print("Kelasi yili", yosh + 1, "yoshda bo'lasiz")
```

**🚀 1-hafta mini-loyiha:** "Tanishuv dasturi" — foydalanuvchidan ism, yosh, shaharni so'rab, chiroyli matn chiqaring.

---

## 📅 2-HAFTA: Operatorlar va Matnlar bilan Ishlash

### Dars 2.1 — Arifmetik Operatorlar

```python
a = 10
b = 3
print(a + b)    # 13  qo'shish
print(a - b)    # 7   ayirish
print(a * b)    # 30  ko'paytirish
print(a / b)    # 3.33...  bo'lish
print(a // b)   # 3   butun bo'lish
print(a % b)    # 1   qoldiq (modul)
print(a ** b)   # 1000  daraja (10^3)
```

**Amaliy misol — qoldiqning foydasi:**
```python
son = 7
if son % 2 == 0:
    print("Juft")
else:
    print("Toq")     # Toq
```

---

### Dars 2.2 — Taqqoslash va Mantiqiy Operatorlar

```python
# Taqqoslash (natija True/False)
print(5 > 3)     # True
print(5 == 5)    # True (teng)
print(5 != 3)    # True (teng emas)
print(5 <= 4)    # False

# Mantiqiy
print(True and False)   # False (ikkalasi ham True bo'lishi kerak)
print(True or False)    # True  (kamida bittasi True)
print(not True)         # False (teskari)
```

---

### Dars 2.3 — Matnlar (Strings) chuqurroq

```python
matn = "Python"
print(len(matn))        # 6  uzunligi
print(matn.upper())     # PYTHON
print(matn.lower())     # python
print(matn[0])          # P  (indeks 0 dan boshlanadi)
print(matn[-1])         # n  (oxirgi harf)
print(matn[0:3])        # Pyt  (slicing)
```

---

### Dars 2.4 — f-string (Matnni formatlash)

**📘 Nazariya:** Eng zamonaviy va qulay usul — `f"..."`.

```python
ism = "Ali"
yosh = 20

# Eski usul (yomon):
print("Salom " + ism + ", yoshing " + str(yosh))

# Yangi usul (zo'r):
print(f"Salom {ism}, yoshing {yosh}")

# Ichida hisoblash ham mumkin:
print(f"Kelasi yil: {yosh + 1}")
print(f"Narx: {19.999:.2f}")   # 20.00 (2 xona)
```

---

### Dars 2.5 — Matn metodlari

```python
matn = "  Salom Dunyo  "
print(matn.strip())            # bo'sh joylarni olib tashlash
print(matn.replace("Dunyo", "Olam"))
print("a,b,c".split(","))      # ['a', 'b', 'c']
print("-".join(["a", "b"]))    # a-b
print("salom".startswith("sa")) # True
print("son123".isdigit())      # False
```

**🚀 2-hafta mini-loyiha:** "Oddiy kalkulyator" — ikkita son va amalni so'rab, natijani chiqaring.

---

## 📅 3-HAFTA: Shartli Operatorlar (if/elif/else)

### Dars 3.1 — `if` operatori

**📘 Nazariya:** Shart to'g'ri bo'lsa kod ishlaydi. **Diqqat: chekinish (indentatsiya — 4 ta bo'sh joy) muhim!**

```python
yosh = 18
if yosh >= 18:
    print("Siz balog'atga yetgansiz")
    print("Saylovda qatnasha olasiz")
```

---

### Dars 3.2 — `if / else`

```python
yosh = 15
if yosh >= 18:
    print("Kirishga ruxsat")
else:
    print("Kirish taqiqlangan")
```

---

### Dars 3.3 — `if / elif / else`

```python
baho = 85

if baho >= 90:
    print("A'lo (5)")
elif baho >= 75:
    print("Yaxshi (4)")
elif baho >= 60:
    print("Qoniqarli (3)")
else:
    print("Qoniqarsiz (2)")
```

---

### Dars 3.4 — Ichma-ich (nested) shartlar va kombinatsiya

```python
yosh = 25
haydovchilik_guvohnomasi = True

if yosh >= 18:
    if haydovchilik_guvohnomasi:
        print("Mashina hayday olasiz")
    else:
        print("Avval guvohnoma oling")
else:
    print("Yoshingiz yetmagan")

# Yoki and bilan qisqaroq:
if yosh >= 18 and haydovchilik_guvohnomasi:
    print("Mashina hayday olasiz")
```

---

### Dars 3.5 — Amaliy masalalar

```python
# Eng katta sonni topish
a, b, c = 5, 9, 3
if a >= b and a >= c:
    print(f"Eng katta: {a}")
elif b >= a and b >= c:
    print(f"Eng katta: {b}")
else:
    print(f"Eng katta: {c}")
```

**🚀 3-hafta mini-loyiha:** "Baholash tizimi" — talabaning ballini so'rab, harf bahosini (A/B/C/D/F) chiqaring.

---

## 📅 4-HAFTA: Sikllar (Loops)

### Dars 4.1 — `for` sikli va `range()`

**📘 Nazariya:** Bir amalni qayta-qayta bajarish.

```python
# 0 dan 4 gacha
for i in range(5):
    print(i)        # 0 1 2 3 4

# 1 dan 5 gacha
for i in range(1, 6):
    print(i)        # 1 2 3 4 5

# 2 qadam bilan
for i in range(0, 10, 2):
    print(i)        # 0 2 4 6 8
```

---

### Dars 4.2 — `while` sikli

**📘 Nazariya:** Shart to'g'ri bo'lguncha takrorlanadi.

```python
son = 1
while son <= 5:
    print(son)
    son = son + 1    # ⚠️ buni unutsangiz — cheksiz sikl!

# Foydalanuvchi to'g'ri kiritguncha so'rash
parol = ""
while parol != "1234":
    parol = input("Parol: ")
print("Kirish muvaffaqiyatli!")
```

---

### Dars 4.3 — `break` va `continue`

```python
# break — siklni to'xtatadi
for i in range(10):
    if i == 5:
        break
    print(i)        # 0 1 2 3 4

# continue — shu qadamni o'tkazib yuboradi
for i in range(5):
    if i == 2:
        continue
    print(i)        # 0 1 3 4
```

---

### Dars 4.4 — Ichma-ich sikllar

```python
# Ko'paytirish jadvali
for i in range(1, 4):
    for j in range(1, 4):
        print(f"{i} x {j} = {i*j}")
    print("---")
```

---

### Dars 4.5 — Sikllar bilan amaliy masalalar

```python
# Sonlar yig'indisi
yigindi = 0
for i in range(1, 101):
    yigindi += i
print(f"1 dan 100 gacha yig'indi: {yigindi}")   # 5050

# Faktorial
n = 5
natija = 1
for i in range(1, n + 1):
    natija *= i
print(f"{n}! = {natija}")   # 120
```

**🚀 4-hafta (oylik) loyiha:** **"Raqamni topish o'yini"**
- Kompyuter 1-100 oralig'ida son o'ylaydi (`random`)
- Foydalanuvchi taxmin qiladi
- Dastur "Kattaroq / Kichikroq" deb ishora beradi
- Topguncha davom etadi, urinishlar sonini sanaydi

```python
import random

sir = random.randint(1, 100)
urinish = 0

while True:
    taxmin = int(input("Taxminingiz (1-100): "))
    urinish += 1
    if taxmin < sir:
        print("Kattaroq son ayting ⬆️")
    elif taxmin > sir:
        print("Kichikroq son ayting ⬇️")
    else:
        print(f"🎉 Topdingiz! {urinish} urinishda!")
        break
```

---

## ✅ 1-OY YAKUNIY TEKSHIRUV

- [ ] O'zgaruvchilar va 4 ta asosiy turni bilaman
- [ ] `input()` va `print()` bilan ishlay olaman
- [ ] f-string ishlata olaman
- [ ] `if/elif/else` bilan shart yoza olaman
- [ ] `for` va `while` sikllarini bilaman
- [ ] `break`, `continue` ni tushunaman
- [ ] "Raqamni topish o'yini"ni mustaqil yozdim

**Oylik test loyihalar:** Kalkulyator, Baholash tizimi, Raqamni topish o'yini.

➡️ Keyingi oy: [`02-oy-python-tuzilmalar-funksiyalar.md`](./02-oy-python-tuzilmalar-funksiyalar.md)
