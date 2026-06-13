# 3-OY — OOP (Obyektga Yo'naltirilgan Dasturlash)

> OOP — bu zamonaviy dasturlashning asosi. Django'ning butun mantiqasi OOP'ga qurilgan. Bu oyni puxta o'zlashtirsangiz, Django siz uchun juda oson bo'ladi.

---

## 📅 1-HAFTA: Class va Object Asoslari

### Dars 1.1 — OOP nima va nega kerak?

**📘 Nazariya:** OOP — real dunyo narsalarini kod orqali ifodalash. Masalan: "Mashina" — bu shablon (class), "mening qizil mashinam" — bu obyekt (object).

- **Class (sinf)** — shablon, chizma
- **Object (obyekt)** — shablondan yasalgan haqiqiy narsa

```python
class Mashina:
    pass

mashina1 = Mashina()    # obyekt yaratdik
print(type(mashina1))   # <class '__main__.Mashina'>
```

---

### Dars 1.2 — `__init__` va atributlar

**📘 Nazariya:** `__init__` — konstruktor. Obyekt yaratilganda avtomatik ishlaydi. `self` — obyektning o'ziga ishora.

```python
class Mashina:
    def __init__(self, marka, rang, yil):
        self.marka = marka
        self.rang = rang
        self.yil = yil

mashina1 = Mashina("Toyota", "qora", 2022)
print(mashina1.marka)    # Toyota
print(mashina1.rang)     # qora

mashina2 = Mashina("BMW", "oq", 2023)
print(mashina2.marka)    # BMW
```

---

### Dars 1.3 — Metodlar (Methods)

**📘 Nazariya:** Metod — class ichidagi funksiya, obyektning harakati.

```python
class Mashina:
    def __init__(self, marka, tezlik=0):
        self.marka = marka
        self.tezlik = tezlik

    def tezlat(self, qiymat):
        self.tezlik += qiymat
        print(f"Tezlik: {self.tezlik} km/h")

    def toxtat(self):
        self.tezlik = 0
        print("Mashina to'xtadi")

mashina = Mashina("Toyota")
mashina.tezlat(50)       # Tezlik: 50 km/h
mashina.tezlat(30)       # Tezlik: 80 km/h
mashina.toxtat()         # Mashina to'xtadi
```

---

### Dars 1.4 — `__str__` va boshqa magic metodlar

```python
class Mahsulot:
    def __init__(self, nom, narx):
        self.nom = nom
        self.narx = narx

    def __str__(self):
        return f"{self.nom} — {self.narx} so'm"

m = Mahsulot("Olma", 10000)
print(m)        # Olma — 10000 so'm (chiroyli!)
```

---

### Dars 1.5 — Amaliy class loyihasi

```python
class Talaba:
    def __init__(self, ism, baholar=None):
        self.ism = ism
        self.baholar = baholar or []

    def baho_qoshish(self, baho):
        self.baholar.append(baho)

    def ortacha(self):
        if not self.baholar:
            return 0
        return sum(self.baholar) / len(self.baholar)

t = Talaba("Ali")
t.baho_qoshish(90)
t.baho_qoshish(85)
print(f"{t.ism} o'rtachasi: {t.ortacha()}")
```

**🚀 Mini-loyiha:** "Kitob" class'i — nom, muallif, sahifa, `oqildi()` metodi.

---

## 📅 2-HAFTA: Inkapsulyatsiya va Property

### Dars 2.1 — Public, Protected, Private atributlar

```python
class BankHisobi:
    def __init__(self, egasi, balans):
        self.egasi = egasi          # public
        self._balans = balans       # protected (kelishuv)
        self.__pin = "1234"         # private (haqiqiy himoya)

    def balansni_korish(self):
        return self._balans

h = BankHisobi("Ali", 1000)
print(h.egasi)              # Ali
print(h.balansni_korish()) # 1000
# print(h.__pin)           # ❌ XATO! to'g'ridan-to'g'ri ko'rib bo'lmaydi
```

---

### Dars 2.2 — Getter va Setter

```python
class Mahsulot:
    def __init__(self, narx):
        self.__narx = narx

    def narx_olish(self):
        return self.__narx

    def narx_ornatish(self, yangi_narx):
        if yangi_narx < 0:
            print("Narx manfiy bo'lolmaydi!")
        else:
            self.__narx = yangi_narx

m = Mahsulot(100)
m.narx_ornatish(-50)       # Narx manfiy bo'lolmaydi!
m.narx_ornatish(200)
print(m.narx_olish())      # 200
```

---

### Dars 2.3 — `@property` dekoratori

```python
class Doira:
    def __init__(self, radius):
        self.radius = radius

    @property
    def yuza(self):
        return 3.14 * self.radius ** 2

d = Doira(5)
print(d.yuza)              # 78.5 (metod, lekin atribut kabi ishlatiladi)
```

---

### Dars 2.4 — Class atributlari va metodlari

```python
class Talaba:
    universitet = "TATU"       # class atributi (hamma uchun umumiy)
    soni = 0

    def __init__(self, ism):
        self.ism = ism          # instance atributi
        Talaba.soni += 1

    @classmethod
    def talabalar_soni(cls):
        return cls.soni

a = Talaba("Ali")
b = Talaba("Vali")
print(Talaba.talabalar_soni())   # 2
print(Talaba.universitet)        # TATU
```

---

### Dars 2.5 — Static metodlar

```python
class Matematika:
    @staticmethod
    def qoshish(a, b):
        return a + b

print(Matematika.qoshish(5, 3))   # 8 (obyekt yaratmasdan)
```

**🚀 Mini-loyiha:** "Bank hisobi" — private balans, getter/setter, tranzaksiyalar tarixi.

---

## 📅 3-HAFTA: Meros (Inheritance) va Polimorfizm

### Dars 3.1 — Meros (Inheritance) asoslari

**📘 Nazariya:** Bir class boshqasidan xususiyatlarni "meros" qilib oladi. Takror kod yozmaslik uchun.

```python
class Hayvon:
    def __init__(self, ism):
        self.ism = ism

    def nafas_olish(self):
        print(f"{self.ism} nafas olyapti")

class It(Hayvon):              # Hayvon'dan meros oladi
    def ovoz(self):
        print(f"{self.ism}: Vov-vov!")

it = It("Bobik")
it.nafas_olish()              # meros olingan metod
it.ovoz()                     # o'z metodi
```

---

### Dars 3.2 — `super()` va konstruktor merosi

```python
class Hayvon:
    def __init__(self, ism, yosh):
        self.ism = ism
        self.yosh = yosh

class Mushuk(Hayvon):
    def __init__(self, ism, yosh, rang):
        super().__init__(ism, yosh)   # ota-class konstruktorini chaqirish
        self.rang = rang

m = Mushuk("Kitty", 2, "oq")
print(m.ism, m.yosh, m.rang)   # Kitty 2 oq
```

---

### Dars 3.3 — Metodni qayta yozish (Override)

```python
class Hayvon:
    def ovoz(self):
        print("Noma'lum ovoz")

class It(Hayvon):
    def ovoz(self):              # qayta yozildi
        print("Vov-vov!")

class Mushuk(Hayvon):
    def ovoz(self):
        print("Miyov!")

for hayvon in [It(), Mushuk()]:
    hayvon.ovoz()               # Vov-vov! / Miyov!
```

---

### Dars 3.4 — Polimorfizm

**📘 Nazariya:** Bir xil metod nomi turli class'larda turlicha ishlaydi.

```python
class Doira:
    def __init__(self, r):
        self.r = r
    def yuza(self):
        return 3.14 * self.r ** 2

class Kvadrat:
    def __init__(self, a):
        self.a = a
    def yuza(self):
        return self.a ** 2

shakllar = [Doira(5), Kvadrat(4)]
for shakl in shakllar:
    print(shakl.yuza())          # har biri o'ziga xos hisoblaydi
```

---

### Dars 3.5 — Ko'p martali meros va MRO

```python
class A:
    def metod(self):
        print("A")

class B(A):
    def metod(self):
        print("B")
        super().metod()

class C(B):
    def metod(self):
        print("C")
        super().metod()

C().metod()        # C B A
print(C.__mro__)   # meros tartibi
```

**🚀 Mini-loyiha:** "Geometrik shakllar" — `Shakl` bazaviy class, undan `Doira`, `Kvadrat`, `Uchburchak`.

---

## 📅 4-HAFTA: Abstraksiya va Amaliy OOP

### Dars 4.1 — Abstract class'lar

```python
from abc import ABC, abstractmethod

class Tolov(ABC):
    @abstractmethod
    def tolash(self, summa):
        pass

class Karta(Tolov):
    def tolash(self, summa):
        print(f"Karta orqali {summa} so'm to'landi")

class Naqd(Tolov):
    def tolash(self, summa):
        print(f"Naqd {summa} so'm to'landi")

Karta().tolash(50000)
# Tolov()                # ❌ XATO! abstract class'dan obyekt yasalmaydi
```

---

### Dars 4.2 — Kompozitsiya (Composition)

**📘 Nazariya:** Class ichida boshqa class obyektidan foydalanish ("...ga ega").

```python
class Motor:
    def ishga_tushir(self):
        print("Motor ishga tushdi")

class Mashina:
    def __init__(self):
        self.motor = Motor()      # Mashina motorga EGA

    def yurish(self):
        self.motor.ishga_tushir()
        print("Mashina yuryapti")

Mashina().yurish()
```

---

### Dars 4.3 — `__eq__`, `__lt__` (taqqoslash metodlari)

```python
class Pul:
    def __init__(self, miqdor):
        self.miqdor = miqdor

    def __eq__(self, other):
        return self.miqdor == other.miqdor

    def __lt__(self, other):
        return self.miqdor < other.miqdor

print(Pul(100) == Pul(100))    # True
print(Pul(50) < Pul(100))      # True
```

---

### Dars 4.4 — Dataclasses (zamonaviy va qisqa)

```python
from dataclasses import dataclass

@dataclass
class Mahsulot:
    nom: str
    narx: float
    soni: int = 0

m = Mahsulot("Olma", 10000, 5)
print(m)              # Mahsulot(nom='Olma', narx=10000, soni=5)
print(m.narx)        # 10000
```

---

### Dars 4.5 — OOP printsiplari xulosasi

| Printsip | Mazmuni |
|----------|---------|
| **Inkapsulyatsiya** | Ma'lumotni yashirish, faqat metodlar orqali kirish |
| **Meros** | Class'lar o'rtasida xususiyatlarni ulashish |
| **Polimorfizm** | Bir nom — turli xatti-harakat |
| **Abstraksiya** | Murakkablikni yashirib, faqat kerakli qismni ko'rsatish |

**🚀 4-hafta (oylik) loyiha:** **"Kutubxona boshqaruv tizimi (OOP)"**

```python
class Kitob:
    def __init__(self, nom, muallif):
        self.nom = nom
        self.muallif = muallif
        self.band = False

class Foydalanuvchi:
    def __init__(self, ism):
        self.ism = ism
        self.olgan_kitoblar = []

class Kutubxona:
    def __init__(self):
        self.kitoblar = []

    def kitob_qoshish(self, kitob):
        self.kitoblar.append(kitob)

    def kitob_berish(self, foydalanuvchi, kitob):
        if kitob.band:
            print("Bu kitob band!")
        else:
            kitob.band = True
            foydalanuvchi.olgan_kitoblar.append(kitob)
            print(f"{kitob.nom} — {foydalanuvchi.ism}ga berildi")

kutubxona = Kutubxona()
k1 = Kitob("Python", "Mark")
kutubxona.kitob_qoshish(k1)
ali = Foydalanuvchi("Ali")
kutubxona.kitob_berish(ali, k1)
```

---

## ✅ 3-OY YAKUNIY TEKSHIRUV

- [ ] Class va obyekt yarata olaman
- [ ] `__init__`, `self`, metodlarni tushunaman
- [ ] Inkapsulyatsiya (private, getter/setter) ni bilaman
- [ ] Meros va `super()` dan foydalana olaman
- [ ] Polimorfizm va override ni tushunaman
- [ ] Abstract class va dataclass bilan ishlay olaman
- [ ] "Kutubxona tizimi"ni OOP bilan yozdim

➡️ Keyingi oy: [`04-oy-python-advanced.md`](./04-oy-python-advanced.md)
