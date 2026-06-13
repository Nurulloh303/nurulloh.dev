import type { BackendCurriculum } from "@/types/curriculum";

export const backendCurriculum: BackendCurriculum = {
  title: "8 oylik Backend Dasturlash kursi",
  subtitle:
    "Python, SQL, PostgreSQL, Django va Django REST Framework orqali backendni 0 dan production darajasigacha bosqichma-bosqich o'rganish rejasi.",
  audience:
    "Kompyuter savodxonligi bor, lekin backendni endi boshlayotgan o'quvchilar uchun. Har bir mavzu avval sodda tushuncha, keyin kod, natija va uy vazifasi bilan beriladi.",
  duration: "8 oy",
  stack: ["Python", "SQL", "PostgreSQL", "Django", "Django REST Framework", "Git", "Docker asoslari"],
  phases: [
    {
      id: "python-db",
      period: "1-5 oy",
      title: "Python + SQL + PostgreSQL",
      description:
        "Dasturlash mantiqi, Python sintaksisi, fayllar, OOP, SQL fikrlash, PostgreSQL va Python orqali database bilan ishlash.",
      stack: ["Python", "OOP", "SQL", "PostgreSQL", "psycopg", "Git"],
      months: [1, 2, 3, 4, 5],
    },
    {
      id: "django-drf",
      period: "6-8 oy",
      title: "Django + Django REST Framework",
      description:
        "Web backend, model-view-template, authentication, REST API, permissions, testing, deployment va yakuniy real loyiha.",
      stack: ["Django", "DRF", "JWT", "Testing", "Deployment", "API docs"],
      months: [6, 7, 8],
    },
  ],
  months: [
    {
      number: 1,
      slug: "oy-1",
      title: "Pythonni 0 dan boshlash",
      summary:
        "Dasturlash nima, Python qanday ishlaydi, o'zgaruvchilar, turlar, shartlar, sikllar va funksiyalar.",
      goal:
        "O'quvchi terminalda Python faylini ishga tushira oladi, oddiy masalalarni kodga aylantiradi va xatoni o'qishni boshlaydi.",
      deliverable: "Kalkulyator, login tekshiruvchi va mini xarajat hisoblagich CLI dasturlari.",
      topics: [
        {
          title: "Muhit: terminal, Python, VS Code va birinchi fayl",
          explanation:
            "Backendchi kodni ko'pincha terminal orqali ishga tushiradi. Shuning uchun birinchi kunlardan `python main.py`, papka yaratish, fayl nomlash va xatoni o'qish odat qilinadi.",
          steps: [
            "Python versiyasini tekshirish: `python --version`.",
            "Loyiha papkasini yaratish va `main.py` faylini yozish.",
            "Kod yuqoridan pastga bajarilishini tushunish.",
            "`print()` orqali natijani ko'rish va xato chiqsa qaysi qatorda ekanini topish.",
          ],
          examples: [
            {
              title: "Birinchi Python dasturi",
              language: "python",
              code: String.raw`name = "Ali"
age = 18

print("Salom,", name)
print("Sizning yoshingiz:", age)`,
              explanation:
                "`name` va `age` o'zgaruvchi. O'zgaruvchi qiymatni vaqtincha saqlaydi. `print()` esa terminalga chiqaradi.",
              result: "Terminalda `Salom, Ali` va `Sizning yoshingiz: 18` chiqadi.",
            },
          ],
          practice:
            "Ism, yosh, shahar va kasb uchun 4 ta o'zgaruvchi yarating. Ularni bitta chiroyli gap qilib terminalga chiqaring.",
        },
        {
          title: "Ma'lumot turlari va input bilan ishlash",
          explanation:
            "Backend foydalanuvchidan, API dan yoki databasedan kelgan qiymatlarni to'g'ri turga aylantiradi. Shu sabab string, integer, float va boolean tushunchasi juda muhim.",
          steps: [
            "`str`, `int`, `float`, `bool` farqini tushunish.",
            "`input()` doim matn qaytarishini yodda saqlash.",
            "Matnni songa aylantirish: `int()` yoki `float()`.",
            "Noto'g'ri turdagi qiymat nima uchun xato berishini ko'rish.",
          ],
          examples: [
            {
              title: "Yoshni inputdan olib hisoblash",
              language: "python",
              code: String.raw`birth_year = int(input("Tug'ilgan yilingiz: "))
current_year = 2026
age = current_year - birth_year

print("Siz taxminan", age, "yoshdasiz")`,
              explanation:
                "`input()` matn beradi. Agar `int()` qilmasak, Python matndan son ayira olmaydi. Backendda ham requestdan kelgan qiymat validatsiya qilinadi.",
              result: "`2008` kiritilsa, natija `18` bo'ladi.",
            },
          ],
          practice:
            "Foydalanuvchidan mahsulot narxi va sonini so'rang. Umumiy summani hisoblab chiqaring.",
        },
        {
          title: "Shart operatorlari: if, elif, else",
          explanation:
            "Backend qaror qabul qiladi: foydalanuvchi paroli to'g'rimi, mahsulot omborda bormi, buyurtma to'langanmi. Bularning asosi `if`.",
          steps: [
            "Taqqoslash operatorlari: `==`, `!=`, `>`, `<`, `>=`, `<=`.",
            "Mantiqiy operatorlar: `and`, `or`, `not`.",
            "Bir nechta holat uchun `elif` ishlatish.",
            "Kod bloklari indentation orqali ajralishini tushunish.",
          ],
          examples: [
            {
              title: "Oddiy login tekshiruvi",
              language: "python",
              code: String.raw`username = input("Login: ")
password = input("Parol: ")

if username == "admin" and password == "12345":
    print("Xush kelibsiz")
elif username == "admin":
    print("Parol noto'g'ri")
else:
    print("Bunday foydalanuvchi yo'q")`,
              explanation:
                "Ikki shart bir vaqtda to'g'ri bo'lsa `and` ishlaydi. Bu keyinchalik authentication mantiqini tushunishga tayyorlaydi.",
              result: "`admin` va `12345` kiritilsa, foydalanuvchi tizimga kiradi.",
            },
          ],
          practice:
            "Ball 86 dan yuqori bo'lsa `A`, 71-85 bo'lsa `B`, 56-70 bo'lsa `C`, undan past bo'lsa `Fail` chiqaring.",
        },
        {
          title: "Sikllar va funksiyalar",
          explanation:
            "Bir xil ishni ko'p marta takrorlash uchun sikl, qayta ishlatiladigan mantiq uchun funksiya kerak. Backendda hisoblash, filterlash va validatsiya ko'pincha funksiya bo'ladi.",
          steps: [
            "`for` bilan ro'yxat elementlarini aylanish.",
            "`while` bilan shart bajarilgunga qadar ishlash.",
            "`def` orqali funksiya yozish.",
            "`return` va `print` farqini tushunish.",
          ],
          examples: [
            {
              title: "Xarajatlarni hisoblash funksiyasi",
              language: "python",
              code: String.raw`def calculate_total(expenses):
    total = 0
    for price in expenses:
        total = total + price
    return total

daily_expenses = [12000, 8000, 25000]
print("Jami:", calculate_total(daily_expenses))`,
              explanation:
                "`calculate_total` istalgan ro'yxatdagi narxlarni yig'adi. `return` natijani qaytaradi, shuning uchun funksiya boshqa joyda ham ishlatiladi.",
              result: "`Jami: 45000` chiqadi.",
            },
          ],
          practice:
            "Ro'yxatdagi sonlardan faqat juftlarini topib, ularning yig'indisini qaytaradigan funksiya yozing.",
        },
      ],
    },
    {
      number: 2,
      slug: "oy-2",
      title: "Python chuqurlashtirish: collection, fayl, xato va OOP",
      summary:
        "List, dict, tuple, set, fayllar, exception handling, modul yaratish va obyektga yo'naltirilgan dasturlash.",
      goal:
        "O'quvchi real ma'lumot strukturasi bilan ishlaydi, fayldan o'qiydi, xatoni boshqaradi va class yozadi.",
      deliverable: "Kontaktlar kitobi, JSON faylga saqlanadigan todo app va oddiy bank account modeli.",
      topics: [
        {
          title: "List va dict bilan real ma'lumot saqlash",
          explanation:
            "Backendda bitta foydalanuvchi dict, foydalanuvchilar ro'yxati esa list ichidagi dictlar ko'rinishida tasavvur qilinadi. Bu keyinchalik JSON va serializerlarni osonlashtiradi.",
          steps: [
            "Listga qo'shish, o'chirish, filterlash.",
            "Dictda key-value orqali ma'lumot olish.",
            "List ichidagi dictlarni sikl bilan aylanish.",
            "Ma'lumot topilmasa `None` qaytarishni tushunish.",
          ],
          examples: [
            {
              title: "Foydalanuvchini username bo'yicha topish",
              language: "python",
              code: String.raw`users = [
    {"id": 1, "username": "ali", "is_active": True},
    {"id": 2, "username": "vali", "is_active": False},
]

def find_user(username):
    for user in users:
        if user["username"] == username:
            return user
    return None

print(find_user("ali"))`,
              explanation:
                "Bu mantiq keyinchalik databasedan `WHERE username = ...` qilishga o'xshaydi. Hozircha ma'lumot RAM ichida turibdi.",
              result: "`{'id': 1, 'username': 'ali', 'is_active': True}` chiqadi.",
            },
          ],
          practice:
            "Mahsulotlar ro'yxatidan narxi 100000 dan yuqori bo'lgan mahsulotlarni qaytaradigan funksiya yozing.",
        },
        {
          title: "Fayl va JSON bilan ishlash",
          explanation:
            "Databasega o'tishdan oldin ma'lumotni faylga yozish yaxshi ko'prik. JSON API va config fayllarda juda ko'p uchraydi.",
          steps: [
            "`open()` bilan fayl o'qish va yozish.",
            "`with` faylni xavfsiz yopishini tushunish.",
            "`json.dump` va `json.load` ishlatish.",
            "Fayl topilmasa xatoni boshqarish.",
          ],
          examples: [
            {
              title: "Todo ro'yxatini JSON faylga saqlash",
              language: "python",
              code: String.raw`import json

todos = [
    {"title": "Python darsini ko'rish", "done": False},
    {"title": "5 ta masala yechish", "done": True},
]

with open("todos.json", "w", encoding="utf-8") as file:
    json.dump(todos, file, indent=2)

with open("todos.json", "r", encoding="utf-8") as file:
    loaded_todos = json.load(file)

print(loaded_todos[0]["title"])`,
              explanation:
                "JSON list va dictlarni matn ko'rinishida saqlaydi. DRF serializerlari ham oxirida JSON javob qaytaradi.",
              result: "`Python darsini ko'rish` chiqadi.",
            },
          ],
          practice:
            "Kontaktlar ro'yxatini `contacts.json` fayliga yozing va dastur qayta ochilganda o'qib chiqaring.",
        },
        {
          title: "Exception handling: xatoni boshqarish",
          explanation:
            "Backend hech qachon foydalanuvchining noto'g'ri inputi sabab to'liq qulab tushmasligi kerak. `try/except` xatoni nazorat bilan ushlaydi.",
          steps: [
            "Keng tarqalgan xatolar: `ValueError`, `KeyError`, `FileNotFoundError`.",
            "`try` ichida xato bo'lishi mumkin bo'lgan kodni yozish.",
            "`except` ichida foydalanuvchiga tushunarli javob berish.",
            "Xatoni yashirmasdan, sababini log qilish odatini shakllantirish.",
          ],
          examples: [
            {
              title: "Noto'g'ri son kiritilsa dastur to'xtamasin",
              language: "python",
              code: String.raw`try:
    price = int(input("Narx: "))
    print("Chegirma bilan:", price * 0.9)
except ValueError:
    print("Narx faqat son bo'lishi kerak")`,
              explanation:
                "Foydalanuvchi `abc` kiritsa `int()` xato beradi. `except ValueError` shu holatni ushlab, dastur nazoratli javob beradi.",
              result: "`abc` kiritilsa, `Narx faqat son bo'lishi kerak` chiqadi.",
            },
          ],
          practice:
            "Bo'lish amali uchun kalkulyator yozing. Nolga bo'lish va son bo'lmagan inputni alohida ushlang.",
        },
        {
          title: "OOP: class, object, method",
          explanation:
            "Django model, serializer va view classlar orqali ishlaydi. Shuning uchun OOP backend uchun majburiy poydevor.",
          steps: [
            "`class` nima va obyekt nima ekanini farqlash.",
            "`__init__` orqali boshlang'ich qiymat berish.",
            "`self` obyektning o'zini anglatishini tushunish.",
            "Method obyekt ustida amal bajarishini ko'rish.",
          ],
          examples: [
            {
              title: "Bank hisob classi",
              language: "python",
              code: String.raw`class BankAccount:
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
print(account.balance)`,
              explanation:
                "`account` obyekt. Unda `owner` va `balance` holati bor. Methodlar shu holatni o'zgartiradi.",
              result: "`Pul yechildi` va `120000` chiqadi.",
            },
          ],
          practice:
            "`Product` class yozing: nom, narx, ombordagi son. `sell(quantity)` methodi omborni kamaytirsin.",
        },
      ],
    },
    {
      number: 3,
      slug: "oy-3",
      title: "SQL asoslari va database fikrlash",
      summary:
        "Table, row, column, primary key, foreign key, SELECT, WHERE, JOIN, GROUP BY va normalization.",
      goal:
        "O'quvchi ma'lumotni jadvalga to'g'ri ajratadi, SQL so'rov yozadi va bog'langan jadvallar bilan ishlaydi.",
      deliverable: "Online do'kon uchun users, products, orders va order_items sxemasi.",
      topics: [
        {
          title: "Database, table va relation tushunchasi",
          explanation:
            "Database - tartibli ma'lumotlar ombori. Table - bir turdagi ma'lumotlar ro'yxati. Relation - jadvallar orasidagi bog'lanish.",
          steps: [
            "Entitylarni ajratish: user, product, order.",
            "Har jadvalga `id` primary key berish.",
            "Bir-biriga bog'langan jadvalda foreign key ishlatish.",
            "Takror ma'lumotni kamaytirish uchun normalization qilish.",
          ],
          examples: [
            {
              title: "Minimal online do'kon sxemasi",
              language: "sql",
              code: String.raw`CREATE TABLE users (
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
);`,
              explanation:
                "`orders.user_id` users jadvalidagi aniq foydalanuvchiga ulanadi. Shu orqali buyurtma kimga tegishli ekani bilinadi.",
            },
          ],
          practice:
            "Kutubxona uchun `authors`, `books`, `borrowers` va `borrow_records` jadvallarini loyihalang.",
        },
        {
          title: "SELECT, WHERE, ORDER BY va LIMIT",
          explanation:
            "Backend API ko'pincha databasedan ma'lumot olib qaytaradi. `SELECT` - qaysi ustunlar kerak, `WHERE` - qaysi qatorlar kerakligini bildiradi.",
          steps: [
            "`SELECT *` va aniq ustun tanlash farqini tushunish.",
            "`WHERE` bilan filter qilish.",
            "`ORDER BY` bilan tartiblash.",
            "`LIMIT` bilan sahifalashga tayyorlanish.",
          ],
          examples: [
            {
              title: "Faol va arzon mahsulotlarni olish",
              language: "sql",
              code: String.raw`SELECT id, title, price
FROM products
WHERE price <= 100000
ORDER BY price ASC
LIMIT 10;`,
              explanation:
                "Bu so'rov narxi 100000 dan oshmagan 10 ta mahsulotni arzonidan qimmatiga qarab olib keladi.",
            },
          ],
          practice:
            "Eng qimmat 5 ta mahsulotni chiqaradigan SQL so'rov yozing.",
        },
        {
          title: "JOIN orqali jadvallarni ulash",
          explanation:
            "Real backendda ma'lumot bitta jadvalda turmaydi. Buyurtma userga, order item productga ulanadi. `JOIN` shu aloqani bitta natijaga yig'adi.",
          steps: [
            "`INNER JOIN` faqat mos kelgan qatorlarni qaytarishini tushunish.",
            "`LEFT JOIN` asosiy jadvaldagi qatorni saqlab qolishini ko'rish.",
            "Alias (`u`, `o`) bilan so'rovni o'qilishi oson qilish.",
            "JOIN sharti har doim `ON` orqali yozilishini unutmaslik.",
          ],
          examples: [
            {
              title: "Buyurtmalarni foydalanuvchi bilan chiqarish",
              language: "sql",
              code: String.raw`SELECT
  o.id AS order_id,
  u.username,
  o.status
FROM orders AS o
JOIN users AS u ON u.id = o.user_id
ORDER BY o.id DESC;`,
              explanation:
                "`orders` jadvalidagi `user_id` orqali `users.id` ga ulanadi. Natijada order bilan username birga chiqadi.",
            },
          ],
          practice:
            "Kitob nomi va author ismini bitta natijada chiqaradigan JOIN yozing.",
        },
        {
          title: "GROUP BY va aggregate funksiyalar",
          explanation:
            "Hisobotlar uchun ma'lumotlarni guruhlash kerak bo'ladi: har user nechta order qildi, umumiy savdo qancha bo'ldi.",
          steps: [
            "`COUNT`, `SUM`, `AVG`, `MIN`, `MAX` funksiyalarini ishlatish.",
            "`GROUP BY` qaysi ustun bo'yicha jamlashini tushunish.",
            "`HAVING` aggregate natijani filterlashini ko'rish.",
            "Hisobot so'rovini API dashboardlar bilan bog'lash.",
          ],
          examples: [
            {
              title: "Har user nechta buyurtma qilganini topish",
              language: "sql",
              code: String.raw`SELECT
  u.username,
  COUNT(o.id) AS orders_count
FROM users AS u
LEFT JOIN orders AS o ON o.user_id = u.id
GROUP BY u.id, u.username
ORDER BY orders_count DESC;`,
              explanation:
                "`LEFT JOIN` order qilmagan userlarni ham chiqaradi. `COUNT(o.id)` esa har user buyurtmalarini sanaydi.",
            },
          ],
          practice:
            "Har category bo'yicha mahsulotlar soni va o'rtacha narxini chiqaradigan so'rov yozing.",
        },
      ],
    },
    {
      number: 4,
      slug: "oy-4",
      title: "PostgreSQL amaliyoti",
      summary:
        "PostgreSQL o'rnatish, psql, data types, constraints, indexes, transactions, explain va backup asoslari.",
      goal:
        "O'quvchi PostgreSQLda productionga yaqin sxema yozadi, constraint bilan ma'lumotni himoya qiladi va sekin queryni tahlil qiladi.",
      deliverable: "PostgreSQLda constraints, indexes va transaction ishlatilgan e-commerce database.",
      topics: [
        {
          title: "PostgreSQL data type va constraintlar",
          explanation:
            "PostgreSQL ma'lumot sifatini database darajasida himoya qiladi. Backend validatsiyasi muhim, lekin database constraint oxirgi himoya qatlamidir.",
          steps: [
            "`SERIAL` yoki identity primary key ishlatish.",
            "`VARCHAR`, `TEXT`, `NUMERIC`, `TIMESTAMP`, `BOOLEAN` turlarini tanlash.",
            "`NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT` qo'shish.",
            "Noto'g'ri ma'lumot databasega kirmasligini tekshirish.",
          ],
          examples: [
            {
              title: "Product jadvalini mustahkamlash",
              language: "sql",
              code: String.raw`CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);`,
              explanation:
                "`CHECK (price >= 0)` manfiy narxni taqiqlaydi. Bu xato backenddan o'tib ketsa ham database uni qabul qilmaydi.",
            },
          ],
          practice:
            "`users` jadvali uchun email unique, age 13 dan katta va created_at default bo'ladigan sxema yozing.",
        },
        {
          title: "Index va query performance",
          explanation:
            "Index kitob mundarijasiga o'xshaydi. Ko'p qatorli jadvalda filter va sort tezlashadi, lekin har insert/update paytida index ham yangilanadi.",
          steps: [
            "Qaysi ustunlarda ko'p filter bo'lishini aniqlash.",
            "`CREATE INDEX` yozish.",
            "`EXPLAIN ANALYZE` orqali query rejasini o'qish.",
            "Keraksiz indexlar yozishni oldini olish.",
          ],
          examples: [
            {
              title: "Orderlar uchun status va created_at index",
              language: "sql",
              code: String.raw`CREATE INDEX idx_orders_status_created_at
ON orders (status, created_at DESC);

EXPLAIN ANALYZE
SELECT id, status, created_at
FROM orders
WHERE status = 'paid'
ORDER BY created_at DESC
LIMIT 20;`,
              explanation:
                "Agar API `paid` orderlarni oxirgisidan boshlab ko'p so'rasa, compound index queryni tezlashtiradi.",
            },
          ],
          practice:
            "Product title bo'yicha qidiruv va category bo'yicha filter uchun qaysi indexlar kerakligini yozing.",
        },
        {
          title: "Transaction: bir nechta amalni bitta xavfsiz jarayon qilish",
          explanation:
            "Pul o'tkazish, buyurtma yaratish va ombor kamaytirish kabi jarayonlarda yarimta bajarilgan holat xavfli. Transaction hammasi bajarilsa commit, xato bo'lsa rollback qiladi.",
          steps: [
            "`BEGIN`, `COMMIT`, `ROLLBACK` tushunchalarini o'rganish.",
            "Ombor soni yetarliligini tekshirish.",
            "Order yaratish va stock kamaytirishni bir transactionga olish.",
            "Xato bo'lsa ma'lumot avvalgi holatda qolishini tekshirish.",
          ],
          examples: [
            {
              title: "Buyurtma yaratishda stock kamaytirish",
              language: "sql",
              code: String.raw`BEGIN;

UPDATE products
SET stock = stock - 1
WHERE id = 7 AND stock > 0;

INSERT INTO orders (user_id, status)
VALUES (3, 'pending');

COMMIT;`,
              explanation:
                "Bu sodda misolda ikki amal bitta transactionda. Amaliy darsda `UPDATE` nechta qatorga ta'sir qilganini tekshirish ham qo'shiladi.",
            },
          ],
          practice:
            "Hisobdan pul yechish va boshqa hisobga qo'shish uchun transaction SQL yozing.",
        },
        {
          title: "Backup, role va xavfsizlik asoslari",
          explanation:
            "Backendchi kamida databasega ulanish useri, parol, permission va backup nimaga kerakligini bilishi kerak.",
          steps: [
            "Development va production database farqini tushunish.",
            "Alohida application role yaratish.",
            "`pg_dump` orqali backup olishni ko'rish.",
            "Secretlarni kodga yozmasdan `.env` orqali saqlash.",
          ],
          examples: [
            {
              title: "Minimal PostgreSQL role va backup buyruqlari",
              language: "bash",
              code: String.raw`createuser backend_app --pwprompt
createdb shop_db --owner=backend_app

pg_dump shop_db > shop_db_backup.sql
psql shop_db < shop_db_backup.sql`,
              explanation:
                "Application uchun alohida user ishlatilsa, permissionni boshqarish osonlashadi. Backup esa xatoda ma'lumotni tiklashga yordam beradi.",
            },
          ],
          practice:
            "Dev database uchun `.env.example` yozing: `DATABASE_URL`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`.",
        },
      ],
    },
    {
      number: 5,
      slug: "oy-5",
      title: "Python + PostgreSQL: backend mantiqini databasega ulash",
      summary:
        "Virtual environment, package manager, environment variables, psycopg, CRUD, repository pattern va mini service layer.",
      goal:
        "O'quvchi Python dasturidan PostgreSQLga ulanadi, parametrli query yozadi va CRUD funksiyalarni modul ko'rinishida ajratadi.",
      deliverable: "PostgreSQL bilan ishlaydigan CLI CRM: customer qo'shish, ro'yxat, qidirish, o'chirish.",
      topics: [
        {
          title: "venv, pip va loyiha strukturasi",
          explanation:
            "Har backend loyihada dependencylar alohida muhitda turishi kerak. Bu bir loyihadagi package boshqa loyihani buzmasligini ta'minlaydi.",
          steps: [
            "`python -m venv .venv` orqali virtual environment yaratish.",
            "`pip install psycopg[binary] python-dotenv` bilan dependency qo'shish.",
            "`requirements.txt` yaratish.",
            "Kodlarni `config.py`, `db.py`, `repositories.py`, `main.py` qilib ajratish.",
          ],
          examples: [
            {
              title: "Loyiha papka tuzilishi",
              language: "text",
              code: String.raw`crm_app/
  .env
  requirements.txt
  main.py
  config.py
  db.py
  repositories.py`,
              explanation:
                "Bunday tuzilma kichik ko'rinsa ham, Django va DRFdagi qatlamli fikrlashga tayyorlaydi.",
            },
          ],
          practice:
            "Yangi `crm_app` papka yarating, venv oching va `requirements.txt` faylga dependencylarni yozing.",
        },
        {
          title: "PostgreSQLga xavfsiz ulanish",
          explanation:
            "Database paroli kod ichida turmasligi kerak. `.env` orqali config o'qiladi, ulanish esa bitta joyda yoziladi.",
          steps: [
            "`.env` faylga `DATABASE_URL` yozish.",
            "`python-dotenv` bilan env qiymatni yuklash.",
            "`psycopg.connect` orqali connection ochish.",
            "`with` orqali connection va cursorni xavfsiz yopish.",
          ],
          examples: [
            {
              title: "db.py ichida connection helper",
              language: "python",
              code: String.raw`import os
import psycopg
from dotenv import load_dotenv

load_dotenv()

def get_connection():
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        raise RuntimeError("DATABASE_URL topilmadi")
    return psycopg.connect(database_url)`,
              explanation:
                "Endi ulanish mantiqi bitta joyda. Boshqa modullar parolni bilmaydi, faqat `get_connection()` ishlatadi.",
            },
          ],
          practice:
            "`DATABASE_URL` yo'q bo'lsa tushunarli xato chiqaradigan config yozing.",
        },
        {
          title: "CRUD va parametrli query",
          explanation:
            "User inputni SQL ichiga string bilan qo'shish SQL injectionga olib keladi. Parametrli query xavfsizroq va to'g'ri usul.",
          steps: [
            "Create, Read, Update, Delete funksiyalarini alohida yozish.",
            "`%s` placeholder orqali parametr yuborish.",
            "`fetchone` va `fetchall` farqini ko'rish.",
            "Transaction uchun connection commit qilish.",
          ],
          examples: [
            {
              title: "Customer qo'shish va qidirish",
              language: "python",
              code: String.raw`from db import get_connection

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
            return cur.fetchone()`,
              explanation:
                "`phone` SQL matniga qo'shib yuborilmaydi, parametr sifatida beriladi. Driver uni xavfsiz uzatadi.",
            },
          ],
          practice:
            "`update_customer_phone` va `delete_customer` funksiyalarini parametrli query bilan yozing.",
        },
        {
          title: "Service layer va mini loyiha yakuni",
          explanation:
            "Repository database bilan gaplashadi, service esa biznes qoidani bajaradi. Masalan, telefon takror bo'lmasin yoki mijoz topilmasa xato qaytsin.",
          steps: [
            "Repository funksiyalarini database amallari bilan cheklash.",
            "Service ichida validatsiya va qoida yozish.",
            "CLI menyu orqali service funksiyalarini chaqirish.",
            "Xatolarni foydalanuvchiga oddiy matn bilan tushuntirish.",
          ],
          examples: [
            {
              title: "Takror telefonni service darajasida tekshirish",
              language: "python",
              code: String.raw`from repositories import create_customer, find_customer_by_phone

def register_customer(name, phone):
    existing_customer = find_customer_by_phone(phone)
    if existing_customer:
        return {"ok": False, "message": "Bu telefon oldin ro'yxatdan o'tgan"}

    customer_id = create_customer(name, phone)
    return {"ok": True, "id": customer_id}`,
              explanation:
                "Bu yondashuv Django service yoki DRF serializer validatsiyasini tushunishga yordam beradi.",
            },
          ],
          practice:
            "CLI menyuda 1) qo'shish 2) ro'yxat 3) telefon bo'yicha qidirish 4) chiqish bo'limlarini qiling.",
        },
      ],
    },
    {
      number: 6,
      slug: "oy-6",
      title: "Django core: web backend poydevori",
      summary:
        "Django project, app, settings, URL routing, views, templates, models, migrations, admin va authentication.",
      goal:
        "O'quvchi Django loyihasini noldan ochadi, model yozadi, migration qiladi, admin panelda boshqaradi va oddiy sahifalar yaratadi.",
      deliverable: "Blog yoki LMS mini sayti: post/course modeli, admin, list/detail sahifa va login/logout.",
      topics: [
        {
          title: "Django project va app tuzilishi",
          explanation:
            "Django project umumiy konfiguratsiya, app esa ma'lum biznes bo'lim. Masalan `config` project, `courses` va `accounts` applar.",
          steps: [
            "`django-admin startproject config .` bilan project ochish.",
            "`python manage.py startapp courses` bilan app yaratish.",
            "`INSTALLED_APPS` ga app qo'shish.",
            "URL routing oqimini tushunish: browser -> urls.py -> view -> response.",
          ],
          examples: [
            {
              title: "Birinchi view va URL",
              language: "python",
              code: String.raw`# courses/views.py
from django.http import HttpResponse

def course_list(request):
    return HttpResponse("Kurslar ro'yxati")

# courses/urls.py
from django.urls import path
from .views import course_list

urlpatterns = [
    path("courses/", course_list, name="course-list"),
]`,
              explanation:
                "URL kelganda Django mos viewni chaqiradi. View `request` qabul qiladi va `response` qaytaradi.",
            },
          ],
          practice:
            "`/about/` va `/contact/` uchun alohida view va URL yozing.",
        },
        {
          title: "Models va migrations",
          explanation:
            "Django model Python class ko'rinishida database jadvalini ifodalaydi. Migration modeldagi o'zgarishni SQLga aylantiradi.",
          steps: [
            "Model fieldlarini tanlash: `CharField`, `TextField`, `DateTimeField`, `ForeignKey`.",
            "`python manage.py makemigrations` bilan migration yaratish.",
            "`python manage.py migrate` bilan databasega qo'llash.",
            "`__str__` admin va shell uchun nom qaytarishini tushunish.",
          ],
          examples: [
            {
              title: "Course modeli",
              language: "python",
              code: String.raw`from django.db import models

class Course(models.Model):
    title = models.CharField(max_length=120)
    description = models.TextField()
    price = models.DecimalField(max_digits=12, decimal_places=2)
    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title`,
              explanation:
                "Bu class database jadvaliga aylanadi. `is_published` orqali kurs ommaga ko'rinadimi yoki yo'qmi boshqariladi.",
            },
          ],
          practice:
            "`Lesson` modelini yozing: course foreign key, title, video_url, order.",
        },
        {
          title: "Admin panel va Django shell",
          explanation:
            "Django admin - backendni tez boshqarish uchun kuchli panel. Shell esa model va querylarni terminalda sinash uchun qulay.",
          steps: [
            "`createsuperuser` bilan admin user yaratish.",
            "Modelni `admin.site.register` qilish.",
            "`list_display`, `search_fields`, `list_filter` qo'shish.",
            "`python manage.py shell` da ORM query sinash.",
          ],
          examples: [
            {
              title: "Course admin sozlamasi",
              language: "python",
              code: String.raw`from django.contrib import admin
from .models import Course

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ("title", "price", "is_published", "created_at")
    search_fields = ("title",)
    list_filter = ("is_published",)`,
              explanation:
                "Admin ro'yxatda kerakli ustunlarni ko'rsatadi, qidiruv va filter qo'shadi. Bu kontent boshqarishni osonlashtiradi.",
            },
          ],
          practice:
            "`LessonAdmin` yozing va darslarni `course` hamda `order` bo'yicha ko'rsating.",
        },
        {
          title: "Templates, auth va protected page",
          explanation:
            "Django server HTML qaytarishi ham mumkin. Login talab qilinadigan sahifalar uchun `login_required` ishlatiladi.",
          steps: [
            "Template papkasini sozlash.",
            "`render(request, template, context)` ishlatish.",
            "Django auth URLlarini ulash.",
            "`login_required` decorator bilan sahifani himoyalash.",
          ],
          examples: [
            {
              title: "Faqat login qilgan user ko'radigan dashboard",
              language: "python",
              code: String.raw`from django.contrib.auth.decorators import login_required
from django.shortcuts import render

@login_required
def dashboard(request):
    return render(request, "dashboard.html", {
        "user": request.user,
    })`,
              explanation:
                "Agar user login qilmagan bo'lsa, Django uni login sahifasiga yuboradi. Bu DRF permissions mavzusiga tayyorlaydi.",
            },
          ],
          practice:
            "Login qilingan userga `Mening kurslarim` sahifasini ko'rsatadigan view yozing.",
        },
      ],
    },
    {
      number: 7,
      slug: "oy-7",
      title: "Django REST Framework: API yaratish",
      summary:
        "Serializer, APIView, generic views, ViewSet, Router, permissions, JWT, filtering, pagination va API error handling.",
      goal:
        "O'quvchi frontend yoki mobile app ishlata oladigan REST API yaratadi, auth va permission qo'shadi.",
      deliverable: "Course API: register/login, course list/detail, lesson list, enrollment va review endpoints.",
      topics: [
        {
          title: "REST API va serializer",
          explanation:
            "REST API JSON orqali gaplashadi. Serializer model obyektini JSONga aylantiradi va kelgan JSONni validatsiya qiladi.",
          steps: [
            "`djangorestframework` ni o'rnatish va `INSTALLED_APPS` ga qo'shish.",
            "ModelSerializer yozish.",
            "`fields` orqali qaysi ustunlar chiqishini boshqarish.",
            "Serializer validatsiyasini xato javob bilan ko'rish.",
          ],
          examples: [
            {
              title: "Course serializer",
              language: "python",
              code: String.raw`from rest_framework import serializers
from .models import Course

class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = ["id", "title", "description", "price", "is_published"]`,
              explanation:
                "Serializer `Course` modelini JSONga chiqaradi. DRF create/update paytida ham shu serializerdan foydalanadi.",
            },
          ],
          practice:
            "`LessonSerializer` yozing va `course`, `title`, `video_url`, `order` fieldlarini chiqaring.",
        },
        {
          title: "APIView va generic views",
          explanation:
            "APIView request methodini aniq boshqarishga imkon beradi. Generic views esa list, create, detail kabi takror ishlarni qisqartiradi.",
          steps: [
            "`GET` request uchun ro'yxat qaytarish.",
            "`POST` request uchun serializer validatsiya qilish.",
            "`ListCreateAPIView` va `RetrieveUpdateDestroyAPIView` ishlatish.",
            "HTTP status code: 200, 201, 400, 404 farqini tushunish.",
          ],
          examples: [
            {
              title: "Course list va create API",
              language: "python",
              code: String.raw`from rest_framework import generics
from .models import Course
from .serializers import CourseSerializer

class CourseListCreateAPIView(generics.ListCreateAPIView):
    queryset = Course.objects.filter(is_published=True)
    serializer_class = CourseSerializer`,
              explanation:
                "GET kelganda ro'yxat qaytadi, POST kelganda yangi course yaratadi. `queryset` faqat published kurslarni ko'rsatadi.",
            },
          ],
          practice:
            "`LessonListCreateAPIView` yozing va faqat bitta course darslarini qaytarish uchun URLdan `course_id` oling.",
        },
        {
          title: "ViewSet, Router va permissions",
          explanation:
            "ViewSet bir model uchun list, retrieve, create, update, delete amallarini bitta classda jamlaydi. Permission kim nima qila olishini belgilaydi.",
          steps: [
            "`ModelViewSet` yaratish.",
            "`DefaultRouter` orqali URLlarni avtomatik hosil qilish.",
            "`IsAuthenticated`, `IsAdminUser`, custom permission farqini ko'rish.",
            "`get_permissions` orqali actionga qarab ruxsat berish.",
          ],
          examples: [
            {
              title: "Admin yozadi, hamma o'qiydi",
              language: "python",
              code: String.raw`from rest_framework import permissions, viewsets
from .models import Course
from .serializers import CourseSerializer

class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]`,
              explanation:
                "Ro'yxat va detail hamma uchun ochiq. Create/update/delete faqat admin uchun. Bu real kurs platformasi uchun kerakli qoida.",
            },
          ],
          practice:
            "Review yaratishni login qilgan userga, review o'chirishni esa review egasi yoki adminga ruxsat beradigan permission yozing.",
        },
        {
          title: "JWT, filtering va pagination",
          explanation:
            "Frontend token orqali APIga kiradi. Katta ro'yxatlar pagination bilan bo'linadi, filter esa userga kerakli ma'lumotni topishga yordam beradi.",
          steps: [
            "`djangorestframework-simplejwt` bilan access va refresh token olish.",
            "`Authorization: Bearer <token>` headerini tushunish.",
            "`PageNumberPagination` sozlash.",
            "Query params orqali filter qilish: `?search=python&ordering=price`.",
          ],
          examples: [
            {
              title: "DRF settings uchun JWT va pagination",
              language: "python",
              code: String.raw`REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ),
    "DEFAULT_PERMISSION_CLASSES": (
        "rest_framework.permissions.IsAuthenticatedOrReadOnly",
    ),
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 10,
}`,
              explanation:
                "Default sozlamalar butun APIga ta'sir qiladi. Kerak bo'lsa view ichida alohida permission yoki pagination beriladi.",
            },
          ],
          practice:
            "Course APIga category filter, search va page size cheklovini qo'shing.",
        },
      ],
    },
    {
      number: 8,
      slug: "oy-8",
      title: "Yakuniy loyiha: productionga yaqin backend",
      summary:
        "Architecture, testing, API documentation, caching asoslari, Docker, deployment, logging va real portfolio loyiha.",
      goal:
        "O'quvchi mustaqil backend loyiha quradi, test yozadi, hujjatlashtiradi, deploy qiladi va GitHub portfolio sifatida topshiradi.",
      deliverable: "To'liq LMS yoki e-commerce REST API: auth, roles, CRUD, filtering, tests, docs, Docker va deployment checklist.",
      topics: [
        {
          title: "Loyiha arxitekturasi va talablarni bo'lish",
          explanation:
            "Yakuniy loyiha kod yozishdan oldin endpointlar, rollar, modellarga bo'linadi. Bu chalkashlikni kamaytiradi.",
          steps: [
            "User story yozish: admin kurs qo'shadi, student enroll qiladi.",
            "Model diagram: User, Course, Lesson, Enrollment, Review.",
            "Endpoint jadval: method, path, permission, body, response.",
            "Git branch va commit odatini ishlatish.",
          ],
          examples: [
            {
              title: "Endpoint reja namunasi",
              language: "text",
              code: String.raw`GET    /api/courses/              hamma
POST   /api/courses/              admin
GET    /api/courses/{id}/         hamma
POST   /api/courses/{id}/enroll/  login user
POST   /api/courses/{id}/reviews/ login user`,
              explanation:
                "Endpoint reja frontendchi bilan kelishish uchun ham kerak. API contract oldindan aniq bo'lsa, integratsiya osonlashadi.",
            },
          ],
          practice:
            "Yakuniy loyiha uchun kamida 12 ta endpointdan iborat API jadval tuzing.",
        },
        {
          title: "Testing: model, serializer va API testlar",
          explanation:
            "Test backend ishonchliligini oshiradi. Har safar o'zgarishdan keyin eski funksiya buzilmaganini tekshiradi.",
          steps: [
            "`pytest` yoki Django `TestCase` bilan test yozish.",
            "Model method va serializer validatsiyasini tekshirish.",
            "APIClient bilan endpointga request yuborish.",
            "Permission test: guest, user, admin holatlarini alohida tekshirish.",
          ],
          examples: [
            {
              title: "Course list API test",
              language: "python",
              code: String.raw`from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework import status
from courses.models import Course

class CourseAPITest(APITestCase):
    def test_course_list_returns_published_courses(self):
        Course.objects.create(title="Python", description="Asoslar", price=100, is_published=True)

        response = self.client.get(reverse("course-list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data["results"]), 1)`,
              explanation:
                "Test published course ro'yxatda chiqishini tekshiradi. Pagination yoqilgan bo'lsa natija `results` ichida bo'ladi.",
            },
          ],
          practice:
            "Admin bo'lmagan user course yarata olmasligini tekshiradigan API test yozing.",
        },
        {
          title: "API documentation va error response standartlari",
          explanation:
            "Yaxshi backend faqat ishlashi emas, tushunarli hujjati bilan ham kuchli. Frontendchi endpointni tez tushunishi kerak.",
          steps: [
            "OpenAPI/Swagger tushunchasini o'rganish.",
            "Har endpoint uchun request va response misolini yozish.",
            "Xatolarni bir xil formatda qaytarish.",
            "README ichida local run, env va test buyruqlarini yozish.",
          ],
          examples: [
            {
              title: "Standart error response",
              language: "json",
              code: String.raw`{
  "error": {
    "code": "course_not_found",
    "message": "Kurs topilmadi",
    "details": {
      "course_id": 42
    }
  }
}`,
              explanation:
                "Bir xil error format frontendda xatoni chiroyli ko'rsatish va debuggingni osonlashtiradi.",
            },
          ],
          practice:
            "Yakuniy loyiha README fayliga setup, endpoints, auth va test bo'limlarini qo'shing.",
        },
        {
          title: "Docker, deployment va production checklist",
          explanation:
            "Productionda kod serverda barqaror ishlashi kerak: env, migration, static files, logging, health check va backup o'ylangan bo'ladi.",
          steps: [
            "Dockerfile va docker-compose vazifasini tushunish.",
            "Django `DEBUG=False`, `ALLOWED_HOSTS`, secret key va database URL sozlash.",
            "Migrationni deploy jarayonida ishlatish.",
            "Logging, monitoring va backup checklist tuzish.",
          ],
          examples: [
            {
              title: "Minimal production checklist",
              language: "text",
              code: String.raw`[ ] DEBUG=False
[ ] SECRET_KEY env orqali berilgan
[ ] ALLOWED_HOSTS to'g'ri sozlangan
[ ] PostgreSQL production database ishlayapti
[ ] python manage.py migrate bajarilgan
[ ] static files collect qilingan
[ ] /health/ endpoint bor
[ ] backup rejasi yozilgan`,
              explanation:
                "Bu checklist deploydan oldin eng ko'p uchraydigan xatolarni kamaytiradi.",
            },
          ],
          practice:
            "Yakuniy loyiha uchun `.env.example`, Dockerfile va deploy checklist tayyorlang.",
        },
      ],
    },
  ],
};
