# 8-OY — Django REST Framework (DRF)

> Zamonaviy ilovalar (mobil, React/Vue frontend) backend bilan **API** orqali gaplashadi. DRF — Django'da professional REST API yaratishning eng kuchli vositasi. Bu oyni tugatsangiz — to'liq Backend Developer bo'lasiz!

---

## 📅 1-HAFTA: API va DRF Asoslari

### Dars 1.1 — API va REST nima?

**📘 Nazariya:**
- **API** (Application Programming Interface) — dasturlar bir-biri bilan ma'lumot almashish usuli
- **REST API** — HTTP orqali ma'lumot uzatish standarti
- Ma'lumot odatda **JSON** formatida uzatiladi

**HTTP metodlari (CRUD):**
| Metod | Vazifa | Misol |
|-------|--------|-------|
| `GET` | O'qish | Postlar ro'yxati |
| `POST` | Yaratish | Yangi post |
| `PUT/PATCH` | O'zgartirish | Postni tahrirlash |
| `DELETE` | O'chirish | Postni o'chirish |

**Status kodlari:**
| Kod | Mazmuni |
|-----|---------|
| `200 OK` | Muvaffaqiyatli |
| `201 Created` | Yaratildi |
| `400 Bad Request` | Noto'g'ri so'rov |
| `401 Unauthorized` | Avtorizatsiya yo'q |
| `403 Forbidden` | Ruxsat yo'q |
| `404 Not Found` | Topilmadi |
| `500 Server Error` | Server xatosi |

---

### Dars 1.2 — DRF o'rnatish va sozlash

```bash
pip install djangorestframework
```

```python
# settings.py
INSTALLED_APPS = [
    # ...
    "rest_framework",
    "blog",
]
```

---

### Dars 1.3 — Serializer (eng muhim tushuncha)

**📘 Nazariya:** Serializer — Python obyektini (model) JSON'ga va aksincha o'zgartiradi.

```python
# blog/serializers.py
from rest_framework import serializers
from .models import Post

class PostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ["id", "sarlavha", "matn", "yaratilgan"]
        # yoki: fields = "__all__"
        read_only_fields = ["id", "yaratilgan"]
```

---

### Dars 1.4 — Birinchi API View (function-based)

```python
# blog/api_views.py
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Post
from .serializers import PostSerializer

@api_view(["GET", "POST"])
def post_list(request):
    if request.method == "GET":
        postlar = Post.objects.all()
        serializer = PostSerializer(postlar, many=True)
        return Response(serializer.data)

    elif request.method == "POST":
        serializer = PostSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
```

---

### Dars 1.5 — Detail view va URL

```python
@api_view(["GET", "PUT", "DELETE"])
def post_detail(request, pk):
    try:
        post = Post.objects.get(pk=pk)
    except Post.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == "GET":
        return Response(PostSerializer(post).data)
    elif request.method == "PUT":
        serializer = PostSerializer(post, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
    elif request.method == "DELETE":
        post.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
```

```python
# urls.py
urlpatterns = [
    path("api/posts/", post_list),
    path("api/posts/<int:pk>/", post_detail),
]
```

**🚀 Mini-loyiha:** "Postlar API" — to'liq CRUD function-based view bilan.

---

## 📅 2-HAFTA: Class-Based Views va ViewSets

### Dars 2.1 — APIView (class-based)

```python
from rest_framework.views import APIView

class PostListAPIView(APIView):
    def get(self, request):
        postlar = Post.objects.all()
        return Response(PostSerializer(postlar, many=True).data)

    def post(self, request):
        serializer = PostSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)
```

---

### Dars 2.2 — Generic Views (kam kod!)

```python
from rest_framework import generics

class PostListCreate(generics.ListCreateAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer

class PostDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
```

Bu bilan butun CRUD 6 qatorda tayyor! 🎉

---

### Dars 2.3 — ViewSets (eng qulay)

```python
from rest_framework import viewsets

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
```

---

### Dars 2.4 — Router (avtomatik URL)

```python
# urls.py
from rest_framework.routers import DefaultRouter
from .api_views import PostViewSet

router = DefaultRouter()
router.register(r"posts", PostViewSet)

urlpatterns = [
    path("api/", include(router.urls)),
]
```

Bu avtomatik yaratadi:
- `GET/POST  /api/posts/`
- `GET/PUT/PATCH/DELETE  /api/posts/{id}/`

---

### Dars 2.5 — Nested serializer va bog'liq ma'lumot

```python
class KategoriyaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Kategoriya
        fields = ["id", "nom"]

class PostSerializer(serializers.ModelSerializer):
    kategoriya = KategoriyaSerializer(read_only=True)
    muallif = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Post
        fields = ["id", "sarlavha", "matn", "kategoriya", "muallif"]
```

**🚀 Mini-loyiha:** "Blog API'ni ViewSet + Router'ga o'tkazish".

---

## 📅 3-HAFTA: Autentifikatsiya va Ruxsatlar

### Dars 3.1 — Permissions (ruxsatlar)

```python
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
```

| Permission | Mazmuni |
|------------|---------|
| `AllowAny` | Hammaga ruxsat |
| `IsAuthenticated` | Faqat kirgan foydalanuvchi |
| `IsAuthenticatedOrReadOnly` | O'qish hammaga, yozish kirganlarga |
| `IsAdminUser` | Faqat admin |

---

### Dars 3.2 — Custom Permission

```python
from rest_framework import permissions

class IsOwnerOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.muallif == request.user
```

---

### Dars 3.3 — Token Authentication

```python
# settings.py
INSTALLED_APPS += ["rest_framework.authtoken"]

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.TokenAuthentication",
    ],
}
```

```bash
python manage.py migrate
```

```python
# urls.py
from rest_framework.authtoken.views import obtain_auth_token

urlpatterns = [
    path("api/token/", obtain_auth_token),
]
```

So'rovda token yuborish: `Authorization: Token abc123...`

---

### Dars 3.4 — JWT Authentication (zamonaviy standart)

```bash
pip install djangorestframework-simplejwt
```

```python
# settings.py
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ],
}
```

```python
# urls.py
from rest_framework_simplejwt.views import (
    TokenObtainPairView, TokenRefreshView,
)

urlpatterns = [
    path("api/token/", TokenObtainPairView.as_view()),
    path("api/token/refresh/", TokenRefreshView.as_view()),
]
```

- `POST /api/token/` → `access` va `refresh` token qaytaradi
- So'rovda: `Authorization: Bearer <access_token>`

---

### Dars 3.5 — Ro'yxatdan o'tish API

```python
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["username", "email", "password"]

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data.get("email", ""),
            password=validated_data["password"],
        )
        return user

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]
```

**🚀 Mini-loyiha:** "JWT bilan himoyalangan blog API" — ro'yxatdan o'tish, kirish, faqat egasi tahrirlaydi.

---

## 📅 4-HAFTA: Ilg'or DRF va Yakuniy Loyiha

### Dars 4.1 — Filtrlash, qidiruv, tartiblash

```bash
pip install django-filter
```

```python
# settings.py
REST_FRAMEWORK = {
    "DEFAULT_FILTER_BACKENDS": [
        "django_filters.rest_framework.DjangoFilterBackend",
        "rest_framework.filters.SearchFilter",
        "rest_framework.filters.OrderingFilter",
    ],
}
```

```python
class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    filterset_fields = ["kategoriya", "chop_etilgan"]
    search_fields = ["sarlavha", "matn"]
    ordering_fields = ["yaratilgan"]
```

Misol: `GET /api/posts/?search=python&ordering=-yaratilgan`

---

### Dars 4.2 — Pagination

```python
# settings.py
REST_FRAMEWORK = {
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 10,
}
```

Misol: `GET /api/posts/?page=2`

---

### Dars 4.3 — Custom action va validatsiya

```python
from rest_framework.decorators import action

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer

    @action(detail=True, methods=["post"])
    def like(self, request, pk=None):
        post = self.get_object()
        post.likes += 1
        post.save()
        return Response({"likes": post.likes})

    def perform_create(self, serializer):
        serializer.save(muallif=self.request.user)
```

```python
# Serializer validatsiya
class PostSerializer(serializers.ModelSerializer):
    def validate_sarlavha(self, value):
        if len(value) < 5:
            raise serializers.ValidationError("Sarlavha qisqa!")
        return value
```

---

### Dars 4.4 — API Documentation (Swagger)

```bash
pip install drf-spectacular
```

```python
# settings.py
REST_FRAMEWORK = {
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
}
```

```python
# urls.py
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

urlpatterns = [
    path("api/schema/", SpectacularAPIView.as_view()),
    path("api/docs/", SpectacularSwaggerView.as_view(url_name="schema")),
]
```

`/api/docs/` — interaktiv API hujjati! 📚

---

### Dars 4.5 — Postman bilan test va CORS

**Postman bilan test:**
1. Postman'ni o'rnating
2. `POST /api/token/` → token oling
3. Headers'ga `Authorization: Bearer <token>` qo'shing
4. CRUD so'rovlarni sinab ko'ring

**Frontend bilan ulash uchun CORS:**
```bash
pip install django-cors-headers
```

```python
# settings.py
INSTALLED_APPS += ["corsheaders"]
MIDDLEWARE = ["corsheaders.middleware.CorsMiddleware"] + MIDDLEWARE
CORS_ALLOWED_ORIGINS = ["http://localhost:3000"]
```

**🚀 4-hafta (YAKUNIY) loyiha:** **"To'liq Blog REST API"**
- JWT autentifikatsiya (ro'yxatdan o'tish, kirish)
- Post, Kategoriya, Izoh modellar va API'lari
- ViewSet + Router
- Ruxsatlar (faqat egasi tahrirlaydi)
- Filtrlash, qidiruv, pagination
- Swagger hujjat
- Postman bilan to'liq test qilingan
- Deploy qilingan jonli API

---

## ✅ 8-OY YAKUNIY TEKSHIRUV (KURS YAKUNI!)

- [ ] REST, HTTP metodlari va status kodlarni bilaman
- [ ] Serializer yozib, JSON bilan ishlay olaman
- [ ] APIView, Generic Views, ViewSet farqini bilaman
- [ ] Router bilan avtomatik URL yarataman
- [ ] Permissions va custom permission yozaman
- [ ] JWT autentifikatsiya o'rnatdim
- [ ] Filtrlash, qidiruv, pagination qo'shaman
- [ ] Swagger hujjat yaratdim
- [ ] Postman bilan API'ni test qildim
- [ ] To'liq Blog REST API yaratib, deploy qildim

🎉🎉🎉 **TABRIKLAYMIZ! Siz 8 oylik Backend kursini tugatdingiz! Endi siz Python + PostgreSQL + Django + DRF biladigan Backend Developer'siz!**

➡️ Keyingi qadamlar: [`09-yakuniy-loyihalar.md`](./09-yakuniy-loyihalar.md)
