# 8 oylik Backend Dasturlash kursi

Python, SQL, PostgreSQL, Django va Django REST Framework orqali backendni 0 dan productionga yaqin darajagacha o'rganish rejasi.

> Kimlar uchun: backendni endi boshlayotgan, lekin muntazam amaliyot qilishga tayyor o'quvchilar uchun.

## Kurs maqsadi

Kurs yakunida o'quvchi:

- Python bilan backend mantiq yozadi.
- SQL va PostgreSQLda jadval, bog'lanish, query, index va transaction tushunchalarini ishlatadi.
- Django orqali model, admin, auth, template va web backend yaratadi.
- Django REST Framework orqali frontend/mobile uchun REST API quradi.
- Yakuniy loyiha sifatida test, hujjat, Docker va deploy checklistli API tayyorlaydi.

## Kurs xaritasi

| Davr | Yo'nalish | Texnologiyalar | Natija |
| --- | --- | --- | --- |
| 1-5 oy | Python + Database | Python, OOP, SQL, PostgreSQL, psycopg | CLI app, database schema, CRUD service |
| 6-8 oy | Django + API | Django, DRF, JWT, Testing, Docker | Productionga yaqin REST API |

---

# 1-oy. Pythonni 0 dan boshlash

## Oy maqsadi

O'quvchi terminalda Python faylini ishga tushiradi, o'zgaruvchi, tur, shart, sikl va funksiya orqali oddiy masalalarni yechadi.

## Oy yakuniy ishi

Kalkulyator, login tekshiruvchi va mini xarajat hisoblagich CLI dasturlari.

## 1. Muhit: terminal, Python, VS Code va birinchi fayl

### Tushuncha

Backendchi kodni ko'pincha terminal orqali ishga tushiradi. Shuning uchun birinchi darsdan `python main.py`, papka yaratish, fayl nomlash va xatoni o'qish odat qilinadi.

### Qadamlar

1. Python versiyasini tekshirish: `python --version`
2. `main.py` faylini yaratish.
3. Kod yuqoridan pastga bajarilishini tushunish.
4. `print()` orqali terminalga natija chiqarish.

### Misol

```python
name = "Ali"
age = 18

print("Salom,", name)
print("Sizning yoshingiz:", age)
```

Natija:

```text
Salom, Ali
Sizning yoshingiz: 18
```

### Uy vazifasi

Ism, yosh, shahar va kasb uchun 4 ta o'zgaruvchi yarating. Ularni bitta chiroyli gap qilib terminalga chiqaring.

## 2. Ma'lumot turlari va input

### Tushuncha

Backendda API, form yoki databasedan kelgan qiymatlar to'g'ri turga aylantiriladi. `input()` doim matn qaytaradi, shuning uchun kerak bo'lsa `int()` yoki `float()` ishlatiladi.

### Misol

```python
birth_year = int(input("Tug'ilgan yilingiz: "))
current_year = 2026
age = current_year - birth_year

print("Siz taxminan", age, "yoshdasiz")
```

### Uy vazifasi

Foydalanuvchidan mahsulot narxi va sonini so'rang. Umumiy summani hisoblab chiqaring.

## 3. Shart operatorlari: if, elif, else

### Tushuncha

Backend qaror qabul qiladi: foydalanuvchi paroli to'g'rimi, mahsulot omborda bormi, buyurtma to'langanmi. Bularning asosi `if`.

### Misol

```python
username = input("Login: ")
password = input("Parol: ")

if username == "admin" and password == "12345":
    print("Xush kelibsiz")
elif username == "admin":
    print("Parol noto'g'ri")
else:
    print("Bunday foydalanuvchi yo'q")
```

### Uy vazifasi

Ball 86 dan yuqori bo'lsa `A`, 71-85 bo'lsa `B`, 56-70 bo'lsa `C`, undan past bo'lsa `Fail` chiqaring.

## 4. Sikllar va funksiyalar

### Tushuncha

Bir xil ishni ko'p marta bajarish uchun sikl, qayta ishlatiladigan mantiq uchun funksiya kerak.

### Misol

```python
def calculate_total(expenses):
    total = 0
    for price in expenses:
        total = total + price
    return total

daily_expenses = [12000, 8000, 25000]
print("Jami:", calculate_total(daily_expenses))
```

### Uy vazifasi

Ro'yxatdagi sonlardan faqat juftlarini topib, ularning yig'indisini qaytaradigan funksiya yozing.

---

# 2-oy. Python chuqurlashtirish: collection, fayl, xato va OOP

## Oy maqsadi

O'quvchi list, dict, JSON, exception handling va classlar orqali real ma'lumot bilan ishlaydi.

## Oy yakuniy ishi

Kontaktlar kitobi, JSON faylga saqlanadigan todo app va oddiy bank account modeli.

## 1. List va dict bilan real ma'lumot saqlash

```python
users = [
    {"id": 1, "username": "ali", "is_active": True},
    {"id": 2, "username": "vali", "is_active": False},
]

def find_user(username):
    for user in users:
        if user["username"] == username:
            return user
    return None

print(find_user("ali"))
```

### Uy vazifasi

Mahsulotlar ro'yxatidan narxi 100000 dan yuqori bo'lgan mahsulotlarni qaytaradigan funksiya yozing.

## 2. Fayl va JSON bilan ishlash

```python
import json

todos = [
    {"title": "Python darsini ko'rish", "done": False},
    {"title": "5 ta masala yechish", "done": True},
]

with open("todos.json", "w", encoding="utf-8") as file:
    json.dump(todos, file, indent=2)

with open("todos.json", "r", encoding="utf-8") as file:
    loaded_todos = json.load(file)

print(loaded_todos[0]["title"])
```

### Uy vazifasi

Kontaktlar ro'yxatini `contacts.json` fayliga yozing va dastur qayta ochilganda o'qib chiqaring.

## 3. Exception handling

```python
try:
    price = int(input("Narx: "))
    print("Chegirma bilan:", price * 0.9)
except ValueError:
    print("Narx faqat son bo'lishi kerak")
```

### Uy vazifasi

Bo'lish amali uchun kalkulyator yozing. Nolga bo'lish va son bo'lmagan inputni alohida ushlang.

## 4. OOP: class, object, method

```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance = self.balance + amount

    def withdraw(self, amount):
        if amount > self.balance:
            return "Mablag' yetarli emas"
        self.balance = self.balance - amount
        return "Pul yechildi"

account = BankAccount("Ali", 100000)
account.deposit(50000)
print(account.withdraw(30000))
print(account.balance)
```

### Uy vazifasi

`Product` class yozing: nom, narx, ombordagi son. `sell(quantity)` methodi omborni kamaytirsin.

---

# 3-oy. SQL asoslari va database fikrlash

## Oy maqsadi

O'quvchi jadval, row, column, primary key, foreign key, SELECT, WHERE, JOIN, GROUP BY va normalizationni tushunadi.

## Oy yakuniy ishi

Online do'kon uchun `users`, `products`, `orders` va `order_items` sxemasi.

## 1. Database, table va relation

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  phone VARCHAR(20) UNIQUE
);

CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  price NUMERIC(12, 2) NOT NULL
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  status VARCHAR(20) NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Uy vazifasi

Kutubxona uchun `authors`, `books`, `borrowers` va `borrow_records` jadvallarini loyihalang.

## 2. SELECT, WHERE, ORDER BY va LIMIT

```sql
SELECT id, title, price
FROM products
WHERE price <= 100000
ORDER BY price ASC
LIMIT 10;
```

### Uy vazifasi

Eng qimmat 5 ta mahsulotni chiqaradigan SQL so'rov yozing.

## 3. JOIN

```sql
SELECT
  o.id AS order_id,
  u.username,
  o.status
FROM orders AS o
JOIN users AS u ON u.id = o.user_id
ORDER BY o.id DESC;
```

### Uy vazifasi

Kitob nomi va author ismini bitta natijada chiqaradigan JOIN yozing.

## 4. GROUP BY va aggregate funksiyalar

```sql
SELECT
  u.username,
  COUNT(o.id) AS orders_count
FROM users AS u
LEFT JOIN orders AS o ON o.user_id = u.id
GROUP BY u.id, u.username
ORDER BY orders_count DESC;
```

### Uy vazifasi

Har category bo'yicha mahsulotlar soni va o'rtacha narxini chiqaradigan so'rov yozing.

---

# 4-oy. PostgreSQL amaliyoti

## Oy maqsadi

O'quvchi PostgreSQLda constraint, index, transaction, role va backup asoslarini ishlatadi.

## Oy yakuniy ishi

Constraints, indexes va transaction ishlatilgan e-commerce database.

## 1. Data type va constraintlar

```sql
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

### Uy vazifasi

`users` jadvali uchun email unique, age 13 dan katta va created_at default bo'ladigan sxema yozing.

## 2. Index va performance

```sql
CREATE INDEX idx_orders_status_created_at
ON orders (status, created_at DESC);

EXPLAIN ANALYZE
SELECT id, status, created_at
FROM orders
WHERE status = 'paid'
ORDER BY created_at DESC
LIMIT 20;
```

### Uy vazifasi

Product title bo'yicha qidiruv va category bo'yicha filter uchun qaysi indexlar kerakligini yozing.

## 3. Transaction

```sql
BEGIN;

UPDATE products
SET stock = stock - 1
WHERE id = 7 AND stock > 0;

INSERT INTO orders (user_id, status)
VALUES (3, 'pending');

COMMIT;
```

### Uy vazifasi

Hisobdan pul yechish va boshqa hisobga qo'shish uchun transaction SQL yozing.

## 4. Backup va xavfsizlik

```bash
createuser backend_app --pwprompt
createdb shop_db --owner=backend_app

pg_dump shop_db > shop_db_backup.sql
psql shop_db < shop_db_backup.sql
```

### Uy vazifasi

Dev database uchun `.env.example` yozing: `DATABASE_URL`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`.

---

# 5-oy. Python + PostgreSQL

## Oy maqsadi

O'quvchi Python dasturidan PostgreSQLga ulanadi, parametrli query yozadi va CRUD funksiyalarni modul ko'rinishida ajratadi.

## Oy yakuniy ishi

PostgreSQL bilan ishlaydigan CLI CRM: customer qo'shish, ro'yxat, qidirish, o'chirish.

## 1. venv, pip va loyiha strukturasi

```text
crm_app/
  .env
  requirements.txt
  main.py
  config.py
  db.py
  repositories.py
```

### Uy vazifasi

Yangi `crm_app` papka yarating, venv oching va `requirements.txt` faylga dependencylarni yozing.

## 2. PostgreSQLga xavfsiz ulanish

```python
import os
import psycopg
from dotenv import load_dotenv

load_dotenv()

def get_connection():
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        raise RuntimeError("DATABASE_URL topilmadi")
    return psycopg.connect(database_url)
```

### Uy vazifasi

`DATABASE_URL` yo'q bo'lsa tushunarli xato chiqaradigan config yozing.

## 3. CRUD va parametrli query

```python
from db import get_connection

def create_customer(name, phone):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO customers (name, phone) VALUES (%s, %s) RETURNING id",
                (name, phone),
            )
            customer_id = cur.fetchone()[0]
            return customer_id

def find_customer_by_phone(phone):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT id, name, phone FROM customers WHERE phone = %s", (phone,))
            return cur.fetchone()
```

### Uy vazifasi

`update_customer_phone` va `delete_customer` funksiyalarini parametrli query bilan yozing.

## 4. Service layer

```python
from repositories import create_customer, find_customer_by_phone

def register_customer(name, phone):
    existing_customer = find_customer_by_phone(phone)
    if existing_customer:
        return {"ok": False, "message": "Bu telefon oldin ro'yxatdan o'tgan"}

    customer_id = create_customer(name, phone)
    return {"ok": True, "id": customer_id}
```

### Uy vazifasi

CLI menyuda 1) qo'shish 2) ro'yxat 3) telefon bo'yicha qidirish 4) chiqish bo'limlarini qiling.

---

# 6-oy. Django core

## Oy maqsadi

O'quvchi Django project, app, URL routing, views, templates, models, migrations, admin va authenticationni tushunadi.

## Oy yakuniy ishi

Blog yoki LMS mini sayti: post/course modeli, admin, list/detail sahifa va login/logout.

## 1. Project va app

```python
# courses/views.py
from django.http import HttpResponse

def course_list(request):
    return HttpResponse("Kurslar ro'yxati")

# courses/urls.py
from django.urls import path
from .views import course_list

urlpatterns = [
    path("courses/", course_list, name="course-list"),
]
```

### Uy vazifasi

`/about/` va `/contact/` uchun alohida view va URL yozing.

## 2. Models va migrations

```python
from django.db import models

class Course(models.Model):
    title = models.CharField(max_length=120)
    description = models.TextField()
    price = models.DecimalField(max_digits=12, decimal_places=2)
    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
```

### Uy vazifasi

`Lesson` modelini yozing: course foreign key, title, video_url, order.

## 3. Admin panel

```python
from django.contrib import admin
from .models import Course

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ("title", "price", "is_published", "created_at")
    search_fields = ("title",)
    list_filter = ("is_published",)
```

### Uy vazifasi

`LessonAdmin` yozing va darslarni `course` hamda `order` bo'yicha ko'rsating.

## 4. Templates va auth

```python
from django.contrib.auth.decorators import login_required
from django.shortcuts import render

@login_required
def dashboard(request):
    return render(request, "dashboard.html", {
        "user": request.user,
    })
```

### Uy vazifasi

Login qilingan userga `Mening kurslarim` sahifasini ko'rsatadigan view yozing.

---

# 7-oy. Django REST Framework

## Oy maqsadi

O'quvchi serializer, APIView, generic views, ViewSet, Router, permissions, JWT, filtering va pagination bilan REST API quradi.

## Oy yakuniy ishi

Course API: register/login, course list/detail, lesson list, enrollment va review endpoints.

## 1. Serializer

```python
from rest_framework import serializers
from .models import Course

class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = ["id", "title", "description", "price", "is_published"]
```

### Uy vazifasi

`LessonSerializer` yozing va `course`, `title`, `video_url`, `order` fieldlarini chiqaring.

## 2. Generic views

```python
from rest_framework import generics
from .models import Course
from .serializers import CourseSerializer

class CourseListCreateAPIView(generics.ListCreateAPIView):
    queryset = Course.objects.filter(is_published=True)
    serializer_class = CourseSerializer
```

### Uy vazifasi

`LessonListCreateAPIView` yozing va faqat bitta course darslarini qaytarish uchun URLdan `course_id` oling.

## 3. ViewSet va permissions

```python
from rest_framework import permissions, viewsets
from .models import Course
from .serializers import CourseSerializer

class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]
```

### Uy vazifasi

Review yaratishni login qilgan userga, review o'chirishni esa review egasi yoki adminga ruxsat beradigan permission yozing.

## 4. JWT va pagination

```python
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ),
    "DEFAULT_PERMISSION_CLASSES": (
        "rest_framework.permissions.IsAuthenticatedOrReadOnly",
    ),
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 10,
}
```

### Uy vazifasi

Course APIga category filter, search va page size cheklovini qo'shing.

---

# 8-oy. Yakuniy loyiha: productionga yaqin backend

## Oy maqsadi

O'quvchi mustaqil backend loyiha quradi, test yozadi, hujjatlashtiradi, deploy qiladi va GitHub portfolio sifatida topshiradi.

## Oy yakuniy ishi

To'liq LMS yoki e-commerce REST API: auth, roles, CRUD, filtering, tests, docs, Docker va deployment checklist.

## 1. Loyiha arxitekturasi

```text
GET    /api/courses/              hamma
POST   /api/courses/              admin
GET    /api/courses/{id}/         hamma
POST   /api/courses/{id}/enroll/  login user
POST   /api/courses/{id}/reviews/ login user
```

### Uy vazifasi

Yakuniy loyiha uchun kamida 12 ta endpointdan iborat API jadval tuzing.

## 2. Testing

```python
from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework import status
from courses.models import Course

class CourseAPITest(APITestCase):
    def test_course_list_returns_published_courses(self):
        Course.objects.create(
            title="Python",
            description="Asoslar",
            price=100,
            is_published=True,
        )

        response = self.client.get(reverse("course-list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data["results"]), 1)
```

### Uy vazifasi

Admin bo'lmagan user course yarata olmasligini tekshiradigan API test yozing.

## 3. API documentation va error format

```json
{
  "error": {
    "code": "course_not_found",
    "message": "Kurs topilmadi",
    "details": {
      "course_id": 42
    }
  }
}
```

### Uy vazifasi

Yakuniy loyiha README fayliga setup, endpoints, auth va test bo'limlarini qo'shing.

## 4. Docker, deployment va checklist

```text
[ ] DEBUG=False
[ ] SECRET_KEY env orqali berilgan
[ ] ALLOWED_HOSTS to'g'ri sozlangan
[ ] PostgreSQL production database ishlayapti
[ ] python manage.py migrate bajarilgan
[ ] static files collect qilingan
[ ] /health/ endpoint bor
[ ] backup rejasi yozilgan
```

### Uy vazifasi

Yakuniy loyiha uchun `.env.example`, Dockerfile va deploy checklist tayyorlang.

---

# Notionda foydalanish tartibi

1. Notionni oching.
2. Chap pastdan `Import` tugmasini bosing.
3. `Markdown & CSV` ni tanlang.
4. Shu faylni yuklang: `backend-kurs-notion.md`
5. Import bo'lgach, har oy bo'limini toggle yoki sub-pagega ajratib chiqishingiz mumkin.

# Keyingi kengaytirish

Keyin har bir oy uchun alohida sahifa ochib, quyidagi formatda chuqurlashtirish tavsiya qilinadi:

- Dars nomi
- Dars maqsadi
- Nazariya
- Kod misol
- Xatolar va debugging
- Amaliy topshiriq
- Uy vazifasi
- Mini loyiha
