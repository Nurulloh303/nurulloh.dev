# 7-OY — Django Chuqur

> Bu oyda real loyihalarda kerak bo'ladigan mavzularni o'rganamiz: formalar, autentifikatsiya (ro'yxatdan o'tish/kirish), ruxsatlar, ilg'or ORM, class-based views va deploy.

---

## 📅 1-HAFTA: Formalar (Forms)

### Dars 1.1 — HTML forma va POST so'rov

```html
<form method="POST">
    {% csrf_token %}
    <input type="text" name="sarlavha">
    <textarea name="matn"></textarea>
    <button type="submit">Yuborish</button>
</form>
```

```python
def post_yaratish(request):
    if request.method == "POST":
        sarlavha = request.POST.get("sarlavha")
        matn = request.POST.get("matn")
        Post.objects.create(sarlavha=sarlavha, matn=matn)
        return redirect("post_list")
    return render(request, "blog/post_form.html")
```

> ⚠️ `{% csrf_token %}` — xavfsizlik uchun shart (CSRF himoyasi).

---

### Dars 1.2 — Django Forms

```python
# blog/forms.py
from django import forms

class PostForm(forms.Form):
    sarlavha = forms.CharField(max_length=200)
    matn = forms.CharField(widget=forms.Textarea)
    email = forms.EmailField()
```

```python
def post_yaratish(request):
    if request.method == "POST":
        form = PostForm(request.POST)
        if form.is_valid():
            data = form.cleaned_data
            print(data["sarlavha"])
            return redirect("post_list")
    else:
        form = PostForm()
    return render(request, "blog/form.html", {"form": form})
```

```html
<form method="POST">
    {% csrf_token %}
    {{ form.as_p }}
    <button>Yuborish</button>
</form>
```

---

### Dars 1.3 — ModelForm (eng qulay!)

```python
# forms.py
from django.forms import ModelForm
from .models import Post

class PostForm(ModelForm):
    class Meta:
        model = Post
        fields = ["sarlavha", "matn", "kategoriya", "rasm"]
```

```python
def post_yaratish(request):
    if request.method == "POST":
        form = PostForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()           # avtomatik bazaga saqlaydi!
            return redirect("post_list")
    else:
        form = PostForm()
    return render(request, "blog/form.html", {"form": form})
```

---

### Dars 1.4 — Validatsiya (tekshirish)

```python
class PostForm(ModelForm):
    class Meta:
        model = Post
        fields = ["sarlavha", "matn"]

    def clean_sarlavha(self):
        sarlavha = self.cleaned_data["sarlavha"]
        if len(sarlavha) < 5:
            raise forms.ValidationError("Sarlavha juda qisqa!")
        return sarlavha
```

---

### Dars 1.5 — Tahrirlash va o'chirish (Update/Delete)

```python
def post_tahrirlash(request, pk):
    post = get_object_or_404(Post, pk=pk)
    if request.method == "POST":
        form = PostForm(request.POST, instance=post)
        if form.is_valid():
            form.save()
            return redirect("post_detail", pk=pk)
    else:
        form = PostForm(instance=post)
    return render(request, "blog/form.html", {"form": form})

def post_ochirish(request, pk):
    post = get_object_or_404(Post, pk=pk)
    if request.method == "POST":
        post.delete()
        return redirect("post_list")
    return render(request, "blog/confirm_delete.html", {"post": post})
```

**🚀 Mini-loyiha:** "Blog CRUD" — to'liq post qo'shish, tahrirlash, o'chirish formalar bilan.

---

## 📅 2-HAFTA: Autentifikatsiya (Authentication)

### Dars 2.1 — Foydalanuvchi ro'yxatdan o'tkazish

```python
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth import login

def royxatdan_otish(request):
    if request.method == "POST":
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)        # avtomatik kirgizish
            return redirect("home")
    else:
        form = UserCreationForm()
    return render(request, "registration/signup.html", {"form": form})
```

---

### Dars 2.2 — Kirish va chiqish (Login/Logout)

```python
# settings.py
LOGIN_URL = "login"
LOGIN_REDIRECT_URL = "home"
LOGOUT_REDIRECT_URL = "home"
```

```python
# urls.py
from django.contrib.auth import views as auth_views

urlpatterns = [
    path("login/", auth_views.LoginView.as_view(), name="login"),
    path("logout/", auth_views.LogoutView.as_view(), name="logout"),
]
```

```html
<!-- registration/login.html -->
<form method="POST">
    {% csrf_token %}
    {{ form.as_p }}
    <button>Kirish</button>
</form>
```

---

### Dars 2.3 — Sahifani himoyalash (login_required)

```python
from django.contrib.auth.decorators import login_required

@login_required
def maxfiy_sahifa(request):
    return render(request, "blog/maxfiy.html")
```

```html
<!-- Template'da foydalanuvchini tekshirish -->
{% if user.is_authenticated %}
    <p>Salom, {{ user.username }}!</p>
    <a href="{% url 'logout' %}">Chiqish</a>
{% else %}
    <a href="{% url 'login' %}">Kirish</a>
{% endif %}
```

---

### Dars 2.4 — Foydalanuvchini ma'lumotga bog'lash

```python
@login_required
def post_yaratish(request):
    if request.method == "POST":
        form = PostForm(request.POST)
        if form.is_valid():
            post = form.save(commit=False)
            post.muallif = request.user      # joriy foydalanuvchi
            post.save()
            return redirect("post_list")
    else:
        form = PostForm()
    return render(request, "blog/form.html", {"form": form})
```

---

### Dars 2.5 — Ruxsatlar (faqat egasi tahrirlay olsin)

```python
@login_required
def post_tahrirlash(request, pk):
    post = get_object_or_404(Post, pk=pk)
    if post.muallif != request.user:
        return HttpResponseForbidden("Sizda ruxsat yo'q!")
    # ... tahrirlash kodi
```

**🚀 Mini-loyiha:** "Foydalanuvchili blog" — ro'yxatdan o'tish, kirish, faqat o'z postini tahrirlash.

---

## 📅 3-HAFTA: Ilg'or ORM va Class-Based Views

### Dars 3.1 — ORM: bog'liq so'rovlar va optimizatsiya

```python
# N+1 muammosi (sekin)
for post in Post.objects.all():
    print(post.muallif.username)     # har post uchun alohida so'rov!

# Yechim: select_related (ForeignKey uchun)
posts = Post.objects.select_related("muallif", "kategoriya")

# prefetch_related (ManyToMany uchun)
posts = Post.objects.prefetch_related("teglar")
```

---

### Dars 3.2 — Agregatsiya va annotatsiya

```python
from django.db.models import Count, Avg, Sum, Q

# Umumiy hisob
Post.objects.aggregate(jami=Count("id"))

# Har kategoriyada nechta post
Kategoriya.objects.annotate(post_soni=Count("postlar"))

# Murakkab filtr (Q obyektlari)
Post.objects.filter(Q(sarlavha__contains="python") | Q(chop_etilgan=True))
```

---

### Dars 3.3 — Class-Based Views (CBV)

**📘 Nazariya:** Takrorlanuvchi kodni kamaytiruvchi tayyor view class'lar.

```python
from django.views.generic import ListView, DetailView

class PostListView(ListView):
    model = Post
    template_name = "blog/post_list.html"
    context_object_name = "postlar"
    paginate_by = 10

class PostDetailView(DetailView):
    model = Post
    template_name = "blog/post_detail.html"
```

```python
# urls.py
urlpatterns = [
    path("", PostListView.as_view(), name="post_list"),
    path("post/<int:pk>/", PostDetailView.as_view(), name="post_detail"),
]
```

---

### Dars 3.4 — CreateView, UpdateView, DeleteView

```python
from django.views.generic import CreateView, UpdateView, DeleteView
from django.urls import reverse_lazy
from django.contrib.auth.mixins import LoginRequiredMixin

class PostCreateView(LoginRequiredMixin, CreateView):
    model = Post
    fields = ["sarlavha", "matn", "kategoriya"]
    template_name = "blog/form.html"

    def form_valid(self, form):
        form.instance.muallif = self.request.user
        return super().form_valid(form)

class PostDeleteView(LoginRequiredMixin, DeleteView):
    model = Post
    success_url = reverse_lazy("post_list")
```

---

### Dars 3.5 — Pagination va qidiruv

```python
class PostListView(ListView):
    model = Post
    paginate_by = 5

    def get_queryset(self):
        qidiruv = self.request.GET.get("q")
        if qidiruv:
            return Post.objects.filter(sarlavha__icontains=qidiruv)
        return Post.objects.all()
```

```html
<!-- Pagination -->
{% if page_obj.has_previous %}
    <a href="?page={{ page_obj.previous_page_number }}">Oldingi</a>
{% endif %}
<span>{{ page_obj.number }} / {{ page_obj.paginator.num_pages }}</span>
{% if page_obj.has_next %}
    <a href="?page={{ page_obj.next_page_number }}">Keyingi</a>
{% endif %}
```

**🚀 Mini-loyiha:** "Blog'ni CBV'ga o'tkazish" + qidiruv + pagination.

---

## 📅 4-HAFTA: Xavfsizlik, Sozlamalar va Deploy

### Dars 4.1 — Maxfiy ma'lumotlar (.env)

```bash
pip install python-decouple
```

```python
# .env fayli (git'ga qo'shilmaydi!)
SECRET_KEY=maxfiy_kalit
DEBUG=True
DB_PASSWORD=parol
```

```python
# settings.py
from decouple import config

SECRET_KEY = config("SECRET_KEY")
DEBUG = config("DEBUG", default=False, cast=bool)
```

```
# .gitignore
.env
venv/
__pycache__/
*.pyc
db.sqlite3
```

---

### Dars 4.2 — Production sozlamalari

```python
# Production uchun
DEBUG = False
ALLOWED_HOSTS = ["mysite.com", "www.mysite.com"]

# Statik fayllar
STATIC_ROOT = BASE_DIR / "staticfiles"
```

```bash
python manage.py collectstatic
```

---

### Dars 4.3 — Signals va custom commands

```python
# signals.py — foydalanuvchi yaratilganda profil yaratish
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth.models import User

@receiver(post_save, sender=User)
def profil_yarat(sender, instance, created, **kwargs):
    if created:
        Profil.objects.create(user=instance)
```

---

### Dars 4.4 — Testlash (Django tests)

```python
# tests.py
from django.test import TestCase
from .models import Post

class PostTest(TestCase):
    def setUp(self):
        Post.objects.create(sarlavha="Test", matn="Matn")

    def test_post_str(self):
        post = Post.objects.get(sarlavha="Test")
        self.assertEqual(str(post), "Test")

    def test_post_list_view(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
```

```bash
python manage.py test
```

---

### Dars 4.5 — Deploy (serverga joylash)

**📘 Nazariya:** Saytni internetga chiqarish. Mashhur platformalar: **Railway**, **Render**, **PythonAnywhere**, **VPS**.

**Deploy uchun kerakli qadamlar:**
1. `requirements.txt` tayyorlash (`pip freeze > requirements.txt`)
2. `gunicorn` o'rnatish (production server)
3. `DEBUG = False`, `ALLOWED_HOSTS` sozlash
4. Static fayllarni `whitenoise` bilan boshqarish
5. PostgreSQL (production baza)
6. Environment variables sozlash

```bash
pip install gunicorn whitenoise
```

```
# Procfile (Railway/Render uchun)
web: gunicorn mysite.wsgi
```

**🚀 4-hafta (oylik) loyiha:** **"To'liq foydalanuvchili blog platformasi (deploy bilan)"**
- Ro'yxatdan o'tish, kirish, profil
- Post CRUD (faqat egasi tahrirlaydi)
- Kategoriya, teglar, qidiruv, pagination
- Izohlar tizimi
- Rasm yuklash
- `.env` bilan xavfsiz sozlama
- Railway/Render'ga deploy qilingan jonli sayt

---

## ✅ 7-OY YAKUNIY TEKSHIRUV

- [ ] Django Forms va ModelForm bilan ishlay olaman
- [ ] Forma validatsiyasini bilaman
- [ ] Foydalanuvchi ro'yxatdan o'tkazish/kirish/chiqishni yozdim
- [ ] `login_required` va ruxsatlarni bilaman
- [ ] select_related, prefetch_related bilan optimizatsiya qilaman
- [ ] Class-Based Views (ListView, CreateView...) ishlataman
- [ ] Pagination va qidiruv qo'sha olaman
- [ ] `.env` bilan maxfiy ma'lumotni himoyalayman
- [ ] Saytni serverga deploy qildim

🎉 **Endi siz to'liq Django Developer'siz! Oxirgi qadam — zamonaviy API yaratish (DRF).**

➡️ Keyingi oy: [`08-oy-drf.md`](./08-oy-drf.md)
