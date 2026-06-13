# 5-OY — Ma'lumotlar Bazasi: SQL va PostgreSQL

> Backend'ning yuragi — ma'lumotlar bazasi. Bu oyda SQL tilini 0 dan o'rganib, PostgreSQL bilan professional ishlashni va uni Python'ga ulashni o'rganamiz.

---

## 📅 1-HAFTA: Ma'lumotlar Bazasi Asoslari va SQL

### Dars 1.1 — Ma'lumotlar bazasi nima?

**📘 Nazariya:**
- **Database (DB)** — ma'lumotlarni tartibli saqlash tizimi
- **SQL** — bazaga "gaplashish" tili (Structured Query Language)
- **Jadval (Table)** — ma'lumotlar satr va ustunlarda saqlanadi (Excel kabi)

**Misol jadval — `talabalar`:**

| id | ism | yosh | shahar |
|----|-----|------|--------|
| 1 | Ali | 20 | Toshkent |
| 2 | Vali | 22 | Samarqand |

- **Ustun (column)** — `ism`, `yosh` (xususiyat)
- **Satr (row)** — bitta talaba (yozuv/record)

**Nega PostgreSQL?**
- Bepul va ochiq kodli
- Eng kuchli relyatsion bazalardan biri
- Django bilan mukammal ishlaydi
- Katta kompaniyalar ishlatadi

---

### Dars 1.2 — PostgreSQL o'rnatish

1. [postgresql.org/download](https://www.postgresql.org/download/) dan yuklang
2. O'rnatishda **parol** belgilang (eslab qoling!)
3. Port: `5432` (standart)
4. **pgAdmin** yoki **DBeaver** ni o'rnating (vizual boshqaruv)

Tekshirish (terminal):
```bash
psql -U postgres
```

---

### Dars 1.3 — Baza va jadval yaratish

```sql
-- Baza yaratish
CREATE DATABASE maktab;

-- Jadval yaratish
CREATE TABLE talabalar (
    id SERIAL PRIMARY KEY,
    ism VARCHAR(50) NOT NULL,
    yosh INTEGER,
    shahar VARCHAR(50),
    yaratilgan TIMESTAMP DEFAULT NOW()
);
```

**Ma'lumot turlari:**
| Tur | Mazmuni |
|-----|---------|
| `SERIAL` | Avto-oshuvchi son (id uchun) |
| `VARCHAR(n)` | Matn (cheklangan) |
| `TEXT` | Uzun matn |
| `INTEGER` | Butun son |
| `DECIMAL` | Kasr son |
| `BOOLEAN` | true/false |
| `DATE` / `TIMESTAMP` | Sana / sana+vaqt |

---

### Dars 1.4 — INSERT (ma'lumot qo'shish)

```sql
INSERT INTO talabalar (ism, yosh, shahar)
VALUES ('Ali', 20, 'Toshkent');

-- Bir nechta
INSERT INTO talabalar (ism, yosh, shahar) VALUES
('Vali', 22, 'Samarqand'),
('Guli', 19, 'Buxoro'),
('Hasan', 25, 'Toshkent');
```

---

### Dars 1.5 — SELECT (ma'lumot olish) asoslari

```sql
SELECT * FROM talabalar;              -- hammasi
SELECT ism, yosh FROM talabalar;      -- faqat 2 ustun
SELECT * FROM talabalar LIMIT 2;      -- faqat 2 ta satr
```

**🚀 Mini-loyiha:** "Kutubxona bazasi" — `kitoblar` jadvali yaratib, 10 ta kitob qo'shing.

---

## 📅 2-HAFTA: So'rovlar (Queries) chuqurroq

### Dars 2.1 — WHERE (filtrlash)

```sql
SELECT * FROM talabalar WHERE yosh > 20;
SELECT * FROM talabalar WHERE shahar = 'Toshkent';
SELECT * FROM talabalar WHERE yosh >= 20 AND shahar = 'Toshkent';
SELECT * FROM talabalar WHERE yosh < 20 OR yosh > 24;
SELECT * FROM talabalar WHERE shahar IN ('Toshkent', 'Buxoro');
SELECT * FROM talabalar WHERE yosh BETWEEN 20 AND 23;
SELECT * FROM talabalar WHERE ism LIKE 'A%';   -- A bilan boshlanadi
SELECT * FROM talabalar WHERE shahar IS NULL;
```

---

### Dars 2.2 — ORDER BY (tartiblash)

```sql
SELECT * FROM talabalar ORDER BY yosh;          -- o'sish
SELECT * FROM talabalar ORDER BY yosh DESC;     -- kamayish
SELECT * FROM talabalar ORDER BY shahar, yosh;  -- ikki ustun bo'yicha
```

---

### Dars 2.3 — UPDATE va DELETE

```sql
-- O'zgartirish
UPDATE talabalar SET yosh = 21 WHERE id = 1;
UPDATE talabalar SET shahar = 'Toshkent', yosh = 23 WHERE ism = 'Vali';

-- ⚠️ WHERE'ni unutmang! Aks holda HAMMA o'zgaradi!
DELETE FROM talabalar WHERE id = 3;
```

---

### Dars 2.4 — Agregat funksiyalar

```sql
SELECT COUNT(*) FROM talabalar;             -- nechta satr
SELECT AVG(yosh) FROM talabalar;            -- o'rtacha yosh
SELECT MAX(yosh), MIN(yosh) FROM talabalar; -- katta/kichik
SELECT SUM(yosh) FROM talabalar;            -- yig'indi
```

---

### Dars 2.5 — GROUP BY va HAVING

```sql
-- Har shaharda nechta talaba
SELECT shahar, COUNT(*) AS soni
FROM talabalar
GROUP BY shahar;

-- Faqat 1 tadan ko'p bo'lgan shaharlar
SELECT shahar, COUNT(*) AS soni
FROM talabalar
GROUP BY shahar
HAVING COUNT(*) > 1;
```

**🚀 Mini-loyiha:** "Do'kon hisoboti" — mahsulotlar bazasidan eng qimmat, o'rtacha narx, kategoriyalar bo'yicha hisobot.

---

## 📅 3-HAFTA: Jadvallar Aloqasi (Relationships) va JOIN

### Dars 3.1 — Bog'lanishlar nazariyasi

**📘 Nazariya:** Real loyihalarda bir nechta jadval bir-biriga bog'lanadi.

- **One-to-Many (bir-ko'p):** Bitta muallif — ko'p kitob
- **Many-to-Many (ko'p-ko'p):** Talaba — kurs (har biri bir nechta)
- **One-to-One (bir-bir):** Foydalanuvchi — profil

- **Primary Key (PK)** — jadvalning unikal identifikatori (`id`)
- **Foreign Key (FK)** — boshqa jadvalga ishora qiluvchi ustun

---

### Dars 3.2 — Foreign Key bilan jadvallar

```sql
CREATE TABLE mualliflar (
    id SERIAL PRIMARY KEY,
    ism VARCHAR(100) NOT NULL
);

CREATE TABLE kitoblar (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(200) NOT NULL,
    muallif_id INTEGER REFERENCES mualliflar(id),
    narx DECIMAL(10, 2)
);

INSERT INTO mualliflar (ism) VALUES ('Abdulla Qodiriy'), ('Cho''lpon');
INSERT INTO kitoblar (nom, muallif_id, narx) VALUES
('O''tkan kunlar', 1, 50000),
('Mehrobdan chayon', 1, 45000),
('Kecha va kunduz', 2, 40000);
```

---

### Dars 3.3 — INNER JOIN

```sql
-- Kitob va uning muallifini birga ko'rsatish
SELECT kitoblar.nom, mualliflar.ism, kitoblar.narx
FROM kitoblar
INNER JOIN mualliflar ON kitoblar.muallif_id = mualliflar.id;
```

Natija:
| nom | ism | narx |
|-----|-----|------|
| O'tkan kunlar | Abdulla Qodiriy | 50000 |

---

### Dars 3.4 — LEFT JOIN va boshqa JOIN turlari

```sql
-- Hamma mualliflar, hatto kitobi bo'lmaganlar ham
SELECT mualliflar.ism, kitoblar.nom
FROM mualliflar
LEFT JOIN kitoblar ON mualliflar.id = kitoblar.muallif_id;
```

| Turi | Mazmuni |
|------|---------|
| `INNER JOIN` | Faqat ikkalasida mos kelganlar |
| `LEFT JOIN` | Chap jadvalning hammasi |
| `RIGHT JOIN` | O'ng jadvalning hammasi |
| `FULL JOIN` | Ikkalasining hammasi |

---

### Dars 3.5 — Many-to-Many va oraliq jadval

```sql
CREATE TABLE talabalar (id SERIAL PRIMARY KEY, ism VARCHAR(50));
CREATE TABLE kurslar (id SERIAL PRIMARY KEY, nom VARCHAR(50));

-- Oraliq jadval
CREATE TABLE talaba_kurs (
    talaba_id INTEGER REFERENCES talabalar(id),
    kurs_id INTEGER REFERENCES kurslar(id),
    PRIMARY KEY (talaba_id, kurs_id)
);

-- Ali qaysi kurslarda?
SELECT t.ism, k.nom
FROM talaba_kurs tk
JOIN talabalar t ON tk.talaba_id = t.id
JOIN kurslar k ON tk.kurs_id = k.id
WHERE t.ism = 'Ali';
```

**🚀 Mini-loyiha:** "Blog bazasi" — `foydalanuvchilar`, `postlar`, `izohlar` jadvallari bog'lanish bilan.

---

## 📅 4-HAFTA: Ilg'or SQL va Python bilan Ulash

### Dars 4.1 — Indekslar va unumdorlik

```sql
-- Tez qidirish uchun indeks
CREATE INDEX idx_talaba_shahar ON talabalar(shahar);

-- Unikal qiymat
ALTER TABLE talabalar ADD COLUMN email VARCHAR(100) UNIQUE;

-- So'rov tahlili
EXPLAIN ANALYZE SELECT * FROM talabalar WHERE shahar = 'Toshkent';
```

---

### Dars 4.2 — Subquery va aggregat birga

```sql
-- O'rtachadan yosh talabalar
SELECT * FROM talabalar
WHERE yosh > (SELECT AVG(yosh) FROM talabalar);

-- Eng ko'p kitob yozgan muallif
SELECT ism FROM mualliflar
WHERE id = (
    SELECT muallif_id FROM kitoblar
    GROUP BY muallif_id ORDER BY COUNT(*) DESC LIMIT 1
);
```

---

### Dars 4.3 — Transaction (tranzaksiya)

**📘 Nazariya:** Bir nechta amal — "hammasi yoki hech narsa". Pul o'tkazmasi misol.

```sql
BEGIN;
UPDATE hisoblar SET balans = balans - 100 WHERE id = 1;
UPDATE hisoblar SET balans = balans + 100 WHERE id = 2;
COMMIT;        -- tasdiqlash

-- Xato bo'lsa:
-- ROLLBACK;   -- bekor qilish
```

---

### Dars 4.4 — Python'ni PostgreSQL'ga ulash (psycopg)

```bash
pip install psycopg2-binary
```

```python
import psycopg2

conn = psycopg2.connect(
    host="localhost",
    dbname="maktab",
    user="postgres",
    password="parol",
    port=5432
)
cur = conn.cursor()

# Ma'lumot olish
cur.execute("SELECT * FROM talabalar WHERE yosh > %s", (20,))
for satr in cur.fetchall():
    print(satr)

# Ma'lumot qo'shish
cur.execute(
    "INSERT INTO talabalar (ism, yosh) VALUES (%s, %s)",
    ("Yangi", 21)
)
conn.commit()

cur.close()
conn.close()
```

**⚠️ Xavfsizlik:** Doim `%s` parametr ishlating, hech qachon f-string bilan so'rov tuzmang (SQL Injection xavfi)!

---

### Dars 4.5 — Ma'lumotlar bazasini loyihalash (DB Design)

**Normalizatsiya printsiplari:**
1. Har bir ustun bitta qiymat saqlasin (atomar)
2. Takrorlanishni kamaytiring
3. Bog'liqlikni Foreign Key bilan ifodalang

**Yaxshi dizayn qadamlar:**
1. Mavjudliklarni (entity) aniqlang: foydalanuvchi, mahsulot, buyurtma
2. Har birining xususiyatlarini yozing
3. Bog'lanishlarni chizing (ER diagramma)
4. Jadvallarga aylantiring

**🚀 4-hafta (oylik) loyiha:** **"Onlayn do'kon bazasi (to'liq dizayn)"**
- Jadvallar: `foydalanuvchilar`, `kategoriyalar`, `mahsulotlar`, `buyurtmalar`, `buyurtma_mahsulot`
- Barcha bog'lanishlar FK bilan
- Python skript: yangi buyurtma qo'shish, hisobot olish
- Murakkab so'rovlar: eng ko'p sotilgan mahsulot, foydalanuvchi xaridlari

```sql
CREATE TABLE foydalanuvchilar (
    id SERIAL PRIMARY KEY,
    ism VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE mahsulotlar (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(200) NOT NULL,
    narx DECIMAL(10,2) NOT NULL,
    omborda INTEGER DEFAULT 0
);

CREATE TABLE buyurtmalar (
    id SERIAL PRIMARY KEY,
    foydalanuvchi_id INTEGER REFERENCES foydalanuvchilar(id),
    sana TIMESTAMP DEFAULT NOW()
);

CREATE TABLE buyurtma_mahsulot (
    buyurtma_id INTEGER REFERENCES buyurtmalar(id),
    mahsulot_id INTEGER REFERENCES mahsulotlar(id),
    soni INTEGER NOT NULL,
    PRIMARY KEY (buyurtma_id, mahsulot_id)
);
```

---

## ✅ 5-OY YAKUNIY TEKSHIRUV

- [ ] PostgreSQL o'rnatdim va ishlatyapman
- [ ] CREATE, INSERT, SELECT, UPDATE, DELETE bilaman
- [ ] WHERE, ORDER BY, LIMIT bilan filtrlay olaman
- [ ] GROUP BY va agregat funksiyalarni bilaman
- [ ] Foreign Key va JOIN bilan jadvallarni bog'lay olaman
- [ ] Transaction va indekslarni tushunaman
- [ ] Python'ni PostgreSQL'ga ulay olaman
- [ ] Onlayn do'kon bazasini loyihalashtirdim

🎉 **Endi siz Python va SQL bilasiz! Vaqt keldi — Django bilan haqiqiy web-ilovalar yaratamiz!**

➡️ Keyingi oy: [`06-oy-django-asoslari.md`](./06-oy-django-asoslari.md)
