# 6-OY — Django Asoslari

> Django — Python'ning eng kuchli web-freymvorki. "Batareyalari bilan keladi" — ya'ni deyarli hamma narsa tayyor. Bu oyda 0 dan to'liq web-sayt yaratamiz.

---

## 📅 1-HAFTA: Django bilan Tanishuv

### Dars 1.1 — Django nima va MTV arxitekturasi

**📘 Nazariya:**
Django — katta loyihalar uchun Python web-freymvork. Instagram, Spotify, YouTube qismlari Django'da yozilgan.

**MTV arxitekturasi:**
- **Model** — ma'lumotlar bazasi bilan ishlash (jadvallar)
- **Template** — foydalanuvchi ko'radigan HTML sahifa
- **View** — mantiq: so'rovni qabul qiladi, javob qaytaradi

```
Foydalanuvchi → URL → View → Model (DB) → Template → Javob
```

---

### Dars 1.2 — Loyiha yaratish

```bash
# Virtual muhit
python -m venv venv
source venv/bin/activate     # Windows: venv\Scripts\activate

# Django o'rnatish
pip install django

# Loyiha yaratish
django-admin startproject mysite
cd mysite

# Serverni ishga tushirish
python manage.py runserver
```

Brauzerda `http://127.0.0.1:8000` oching — Django sahifasi chiqadi! 🚀

---

### Dars 1.3 — Loyiha tuzilmasi

```
mysite/
├── manage.py            # boshqaruv buyruqlari
├── mysite/
│   ├── settings.py      # sozlamalar (ENG MUHIM)
│   ├── urls.py          # asosiy URL'lar
│   ├── wsgi.py          # server ulanishi
│   └── asgi.py          # async server
```

> ⚠️ **Eslatma:** Django versiyangizga mos rasmiy hujjatlarni o'qing. Yangi versiyalarda ba'zi narsalar o'zgargan bo'lishi mumkin.

---

### Dars 1.4 — App (ilova) yaratish

**📘 Nazariya:** Loyiha — bir nechta "app"lardan iborat. Har app bitta vazifa (blog, do'kon, foydalanuvchilar).

```bash
python manage.py startapp blog
```

`settings.py` ichida ro'yxatdan o'tkazing:
```python
INSTALLED_APPS = [
    # ... boshqalar
    "blog",
]
```

App tuzilmasi:
```
blog/
├── models.py        # ma'lumotlar
├── views.py         # mantiq
├── admin.py         # admin panel
├── apps.py
└── migrations/
```

---

### Dars 1.5 — Birinchi View va URL

```python
# blog/views.py
from django.http import HttpResponse

def home(request):
    return HttpResponse("<h1>Salom, Django!</h1>")
```

```python
# blog/urls.py (yangi fayl yarating)
from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
]
```

```python
# mysite/urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", include("blog.urls")),
]
```

Brauzerda ochib ko'ring! 🎉

**🚀 Mini-loyiha:** 3 ta sahifa (`/`, `/about`, `/contact`) yarating, har biri HttpResponse qaytarsin.

---

## 📅 2-HAFTA: Templates va Static Fayllar

### Dars 2.1 — Template (HTML) ulash

```python
# blog/views.py
from django.shortcuts import render

def home(request):
    return render(request, "blog/home.html")
```

```
blog/
└── templates/
    └── blog/
        └── home.html
```

```html
<!-- blog/templates/blog/home.html -->
<!DOCTYPE html>
<html>
<head><title>Bosh sahifa</title></head>
<body>
    <h1>Mening blogim</h1>
</body>
</html>
```

---

### Dars 2.2 — Template'ga ma'lumot uzatish (Context)

```python
def home(request):
    context = {
        "ism": "Ali",
        "postlar": ["Birinchi post", "Ikkinchi post"],
    }
    return render(request, "blog/home.html", context)
```

```html
<h1>Salom, {{ ism }}!</h1>
<ul>
    {% for post in postlar %}
        <li>{{ post }}</li>
    {% endfor %}
</ul>
```

---

### Dars 2.3 — Template tili (DTL)

```html
<!-- Shartlar -->
{% if foydalanuvchi %}
    <p>Xush kelibsiz, {{ foydalanuvchi }}</p>
{% else %}
    <p>Iltimos, kiring</p>
{% endif %}

<!-- Sikl bilan bo'sh holat -->
{% for post in postlar %}
    <li>{{ post }}</li>
{% empty %}
    <li>Postlar yo'q</li>
{% endfor %}

<!-- Filtrlar -->
{{ ism|upper }}              <!-- katta harf -->
{{ matn|truncatewords:10 }}  <!-- 10 so'z -->
{{ narx|default:"Noma'lum" }}
```

---

### Dars 2.4 — Template meros (extends)

```html
<!-- base.html -->
<!DOCTYPE html>
<html>
<head><title>{% block title %}Sayt{% endblock %}</title></head>
<body>
    <nav>Menyu</nav>
    {% block content %}{% endblock %}
    <footer>2024</footer>
</body>
</html>
```

```html
<!-- home.html -->
{% extends "blog/base.html" %}

{% block title %}Bosh sahifa{% endblock %}

{% block content %}
    <h1>Bu bosh sahifa</h1>
{% endblock %}
```

---

### Dars 2.5 — Static fayllar (CSS, JS, rasm)

```python
# settings.py
STATIC_URL = "static/"
```

```
blog/
└── static/
    └── blog/
        ├── style.css
        └── logo.png
```

```html
{% load static %}
<link rel="stylesheet" href="{% static 'blog/style.css' %}">
<img src="{% static 'blog/logo.png' %}" alt="Logo">
```

**🚀 Mini-loyiha:** "Portfolio sayti" — base template, 3 sahifa, CSS bilan dizayn.

---

## 📅 3-HAFTA: Modellar va ORM

### Dars 3.1 — Model yaratish

**📘 Nazariya:** Model — ma'lumotlar bazasi jadvalining Python class ko'rinishi. SQL yozmasdan baza bilan ishlaymiz!

```python
# blog/models.py
from django.db import models

class Post(models.Model):
    sarlavha = models.CharField(max_length=200)
    matn = models.TextField()
    yaratilgan = models.DateTimeField(auto_now_add=True)
    chop_etilgan = models.BooleanField(default=False)

    def __str__(self):
        return self.sarlavha
```

**Maydon turlari:**
| Maydon | Mazmuni |
|--------|---------|
| `CharField` | Qisqa matn (max_length kerak) |
| `TextField` | Uzun matn |
| `IntegerField` | Butun son |
| `DecimalField` | Kasr son |
| `BooleanField` | true/false |
| `DateTimeField` | Sana va vaqt |
| `EmailField` | Email |
| `ImageField` | Rasm |

---

### Dars 3.2 — Migratsiyalar (Migrations)

**📘 Nazariya:** Migratsiya — model o'zgarishlarini bazaga qo'llash.

```bash
# O'zgarishlarni tayyorlash
python manage.py makemigrations

# Bazaga qo'llash
python manage.py migrate
```

> Modelni o'zgartirsangiz — doim bu ikki buyruqni qayta bajaring!

---

### Dars 3.3 — PostgreSQL'ni ulash

```bash
pip install psycopg2-binary
```

```python
# settings.py
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": "mysite_db",
        "USER": "postgres",
        "PASSWORD": "parol",
        "HOST": "localhost",
        "PORT": "5432",
    }
}
```

So'ng `python manage.py migrate`.

---

### Dars 3.4 — ORM bilan ma'lumot bilan ishlash (CRUD)

```python
# Django shell: python manage.py shell
from blog.models import Post

# CREATE
post = Post.objects.create(sarlavha="Birinchi", matn="Salom dunyo")

# READ
hammasi = Post.objects.all()
bitta = Post.objects.get(id=1)
filtr = Post.objects.filter(chop_etilgan=True)
birinchi = Post.objects.first()

# Filtrlash (SQL WHERE)
Post.objects.filter(sarlavha__contains="birin")
Post.objects.filter(yaratilgan__year=2024)
Post.objects.exclude(chop_etilgan=True)
Post.objects.order_by("-yaratilgan")

# UPDATE
post = Post.objects.get(id=1)
post.sarlavha = "O'zgargan"
post.save()

# DELETE
post.delete()
```

---

### Dars 3.5 — Model'ni View'da ishlatish

```python
# views.py
from django.shortcuts import render, get_object_or_404
from .models import Post

def post_royxati(request):
    postlar = Post.objects.filter(chop_etilgan=True).order_by("-yaratilgan")
    return render(request, "blog/post_list.html", {"postlar": postlar})

def post_batafsil(request, post_id):
    post = get_object_or_404(Post, id=post_id)
    return render(request, "blog/post_detail.html", {"post": post})
```

```python
# urls.py
urlpatterns = [
    path("", views.post_royxati, name="post_list"),
    path("post/<int:post_id>/", views.post_batafsil, name="post_detail"),
]
```

**🚀 Mini-loyiha:** "Blog" — postlar ro'yxati va batafsil sahifasi, bazadan o'qib.

---

## 📅 4-HAFTA: Admin Panel va Bog'lanishlar

### Dars 4.1 — Django Admin panel

```bash
# Superuser yaratish
python manage.py createsuperuser
```

```python
# blog/admin.py
from django.contrib import admin
from .models import Post

admin.site.register(Post)
```

`http://127.0.0.1:8000/admin` — kuchli admin panel tayyor! 🎉

---

### Dars 4.2 — Admin panelni sozlash

```python
@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ("sarlavha", "yaratilgan", "chop_etilgan")
    list_filter = ("chop_etilgan", "yaratilgan")
    search_fields = ("sarlavha", "matn")
    list_editable = ("chop_etilgan",)
    ordering = ("-yaratilgan",)
```

---

### Dars 4.3 — Model bog'lanishlari (ForeignKey)

```python
class Kategoriya(models.Model):
    nom = models.CharField(max_length=100)
    def __str__(self):
        return self.nom

class Post(models.Model):
    sarlavha = models.CharField(max_length=200)
    kategoriya = models.ForeignKey(
        Kategoriya,
        on_delete=models.CASCADE,
        related_name="postlar"
    )
    muallif = models.ForeignKey(
        "auth.User",
        on_delete=models.CASCADE
    )
```

```python
# Foydalanish
kategoriya = Kategoriya.objects.get(nom="Sport")
kategoriya.postlar.all()         # shu kategoriyadagi postlar
post.kategoriya.nom              # postning kategoriyasi
```

---

### Dars 4.4 — ManyToMany va OneToOne

```python
class Teg(models.Model):
    nom = models.CharField(max_length=50)

class Post(models.Model):
    sarlavha = models.CharField(max_length=200)
    teglar = models.ManyToManyField(Teg, blank=True)

class Profil(models.Model):
    user = models.OneToOneField("auth.User", on_delete=models.CASCADE)
    bio = models.TextField(blank=True)
```

```python
# ManyToMany ishlatish
post.teglar.add(teg1, teg2)
post.teglar.all()
post.teglar.remove(teg1)
```

---

### Dars 4.5 — Media fayllar (rasm yuklash)

```python
# settings.py
MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"
```

```python
# models.py
class Post(models.Model):
    rasm = models.ImageField(upload_to="postlar/", blank=True)
```

```bash
pip install Pillow      # rasm uchun kerak
```

**🚀 4-hafta (oylik) loyiha:** **"To'liq Blog sayti"**
- Modellar: `Post`, `Kategoriya`, `Teg` (bog'lanishlar bilan)
- Sahifalar: bosh sahifa, post batafsil, kategoriya bo'yicha filtr
- Rasm yuklash
- Admin panel to'liq sozlangan
- Template meros bilan chiroyli dizayn
- PostgreSQL bazasi

---

## ✅ 6-OY YAKUNIY TEKSHIRUV

- [ ] Django loyiha va app yarata olaman
- [ ] URL, View, Template bog'lay olaman
- [ ] Template tili (DTL) va meros bilan ishlay olaman
- [ ] Model yaratib, migratsiya qila olaman
- [ ] PostgreSQL'ni Django'ga uladim
- [ ] ORM bilan CRUD amallarini bajara olaman
- [ ] Admin panelni sozlay olaman
- [ ] ForeignKey, ManyToMany bog'lanishlarni bilaman
- [ ] To'liq blog saytini yaratdim

➡️ Keyingi oy: [`07-oy-django-chuqur.md`](./07-oy-django-chuqur.md)
