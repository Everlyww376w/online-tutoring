# tutor-project-db — база данных и API платформы онлайн-репетиторства

## Название проекта

**Онлайн-репетиторство** — база данных и REST API платформы для поиска
репетиторов и записи на индивидуальные онлайн-занятия.

## Описание проекта

Учебный проект по дисциплине «Базы данных». Реализована backend-часть
платформы онлайн-репетиторства:

- каталог учебных предметов;
- профили репетиторов (образование, опыт, стоимость занятия);
- профили учеников;
- направления репетиторов — предметы, которые преподаёт репетитор;
- запись учеников на онлайн-занятия (дата, время, длительность, ссылка на встречу, статус);
- учёт оплаты занятий (сумма, дата, способ оплаты, статус платежа);
- пользовательские (raw) запросы: расписание репетитора, его статистика,
  предметы репетитора, рейтинг репетиторов по предмету, просроченные платежи.

Автор: **Ламаш Александра**, группа **И-3-25**.

## Технологии

| Технология | Назначение |
|---|---|
| Node.js 18 | серверная платформа |
| Express | веб-фреймворк, REST API |
| Sequelize | ORM: модели, связи, миграция схемы |
| PostgreSQL 15 | база данных |
| Docker / Docker Compose | контейнеризация БД и приложения |
| Swagger (OpenAPI 3.0) | документация API |
| Postman | тестирование API |

## Схема базы данных

Концептуальная схема уровня ключей:

![Схема БД](docs/db-schema.png)

## Установка

1. Клонировать репозиторий:

```bash
git clone https://github.com/lamash-a/tutor-project-db.git
cd tutor-project-db
```

2. Создать файл `.env` в корне проекта (по образцу `.env.sample`):

```bash
cp .env.sample .env
```

3. Собрать и запустить контейнеры:

```bash
docker compose up -d --build
```

4. Проверить работу сервера: <http://localhost:6868>.

## Использование

Базовый адрес API: `http://localhost:6868/api`.

| Метод | URL | Описание |
|---|---|---|
| POST / GET / DELETE | `/api/subjects` | создание, список, удаление всех предметов |
| GET / PUT / DELETE | `/api/subjects/:id` | предмет по идентификатору |
| POST / GET / DELETE | `/api/tutors` | репетиторы |
| GET / PUT / DELETE | `/api/tutors/:id` | репетитор по идентификатору |
| POST / GET / DELETE | `/api/students` | ученики |
| GET / PUT / DELETE | `/api/students/:id` | ученик по идентификатору |
| POST / GET / DELETE | `/api/lessons` | занятия |
| GET / PUT / DELETE | `/api/lessons/:id` | занятие по идентификатору |
| POST / GET / DELETE | `/api/payments` | платежи |
| GET / PUT / DELETE | `/api/payments/:id` | платёж по идентификатору |
| POST / GET / DELETE | `/api/tutorsubjects` | направления репетиторов |
| GET / PUT / DELETE | `/api/tutorsubjects/:id` | направление по идентификатору |

Примеры запросов:

```bash
curl -X POST http://localhost:6868/api/subjects \
  -H "Content-Type: application/json" \
  -d '{"name": "Математика", "description": "Школьный курс, 5–11 класс"}'

curl http://localhost:6868/api/subjects

curl "http://localhost:6868/api/tutors/1/schedule?date=2025-12-15"

curl "http://localhost:6868/api/tutors/1/stats?from=2025-12-01&to=2025-12-31"

curl http://localhost:6868/api/lessons/1/subjectname
```

## Документация

Интерактивная документация Swagger UI:

<http://localhost:6868/api-docs>

## Вклад

1. Создайте форк репозитория.
2. Создайте ветку для новой функциональности (`git checkout -b feature/new`).
3. Внесите изменения и сделайте коммит (`git commit -am "add feature"`).
4. Отправьте ветку (`git push origin feature/new`) и откройте pull request.

## Лицензия

Проект распространяется по лицензии **MIT**.

## Контакты

Ламаш Александра, группа И-3-25 — e-mail: lamash@example.com,
GitHub: [lamash-a](https://github.com/lamash-a)

## Благодарности

Проект создан на основе учебного шаблона `bezkoder` (Node.js + Express +
Sequelize + PostgreSQL) и методических указаний по дисциплине «Базы данных».
