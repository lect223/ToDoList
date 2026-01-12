Django + React Todo App
Простое мобильное веб-приложение для управления заметками и задачами.

🛠 Технологии
Бэкенд: Django + Django REST Framework (Python)

Фронтенд: React (JavaScript)

База данных: SQLite (по умолчанию)

Стили: CSS с мобильной адаптацией

🎯 Суть проекта
Мобильно-оптимизированное приложение для создания, редактирования и отслеживания заметок/задач. Работает в браузере на любом устройстве.

🚀 Быстрый запуск
1. Установите зависимости:
bash
# Python 3.8+ с сайта python.org
# Node.js LTS с сайта nodejs.org
2. Клонируйте и запустите:
bash
git clone https://github.com/ваш-юзернейм/django-react-todo.git
cd django-react-todo
3. Запустите оба сервера:
В первом терминале (бэкенд):

bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver
Во втором терминале (фронтенд):

bash
cd frontend
npm install
npm start
4. Откройте в браузере:
Фронтенд: http://localhost:3000

Админка Django: http://127.0.0.1:8000/admin