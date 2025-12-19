## Dockerized Express + MongoDB

### Запуск
- Встановіть Docker та Docker Compose.
- У корені `project/src` виконайте `docker-compose up --build`.
- Відкрийте `http://localhost:3000` для перевірки вітання, `http://localhost:3000/health` для JSON статусу.

### Розробка з live-reload
- Код всередині `project/src` синхронізується у контейнер (`volumes` в `docker-compose.yml`), тож змініть `app.js` і сервіс перевантажиться завдяки `nodemon`.
- При потребі встановіть нові залежності: `docker compose run --rm app npm install <package>`.

### MongoDB
- MongoDB запускається окремим сервісом `mongo` (образ `mongo:7`).
- Додаток використовує змінну `MONGODB_URI=mongodb://mongo:27017/mydb`, налаштовану в `docker-compose.yml`.
- Дані зберігаються в volume `mongo_data`, щоб не втрачати їх між перезапусками.
