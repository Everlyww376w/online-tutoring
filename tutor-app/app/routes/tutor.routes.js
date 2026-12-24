module.exports = (app) => {
  const tutors = require("../controllers/tutor.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/tutors:
   *   post:
   *     summary: Создание нового репетитора
   *     tags:
   *       - Tutor
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Tutor'
   *     responses:
   *       200:
   *         description: Созданная запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Tutor'
   */
  router.post("/", tutors.create);

  /**
   * @openapi
   * /api/tutors:
   *   get:
   *     summary: Получение списка всех репетиторов
   *     tags:
   *       - Tutor
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Tutor'
   */
  router.get("/", tutors.findAll);

  /**
   * @openapi
   * /api/tutors/{id}/subjects:
   *   get:
   *     summary: Получение предметов репетитора
   *     tags:
   *       - Tutor
   *     parameters:
   *       - in: path
   *         name: id
   *         description: Идентификатор записи
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Результат выполнения запроса
   */
  router.get("/:id/subjects", tutors.getTutorSubjects);

  /**
   * @openapi
   * /api/tutors/{id}/schedule:
   *   get:
   *     summary: Получение расписания репетитора на дату
   *     tags:
   *       - Tutor
   *     parameters:
   *       - in: path
   *         name: id
   *         description: Идентификатор записи
   *         required: true
   *         schema:
   *           type: integer
   *       - in: query
   *         name: date
   *         description: Дата занятия в формате ГГГГ-ММ-ДД
   *         required: true
   *         schema:
   *           type: string
   *           example: 2025-12-15
   *     responses:
   *       200:
   *         description: Результат выполнения запроса
   */
  router.get("/:id/schedule", tutors.getTutorSchedule);

  /**
   * @openapi
   * /api/tutors/{id}/stats:
   *   get:
   *     summary: Получение статистики репетитора за период
   *     tags:
   *       - Tutor
   *     parameters:
   *       - in: path
   *         name: id
   *         description: Идентификатор записи
   *         required: true
   *         schema:
   *           type: integer
   *       - in: query
   *         name: from
   *         description: Начало периода (ГГГГ-ММ-ДД)
   *         required: true
   *         schema:
   *           type: string
   *           example: 2025-12-01
   *       - in: query
   *         name: to
   *         description: Конец периода (ГГГГ-ММ-ДД)
   *         required: true
   *         schema:
   *           type: string
   *           example: 2025-12-31
   *     responses:
   *       200:
   *         description: Результат выполнения запроса
   */
  router.get("/:id/stats", tutors.getTutorStats);

  /**
   * @openapi
   * /api/tutors/{id}:
   *   get:
   *     summary: Получение репетитора по идентификатору
   *     tags:
   *       - Tutor
   *     parameters:
   *       - in: path
   *         name: id
   *         description: Идентификатор записи
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Найденная запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Tutor'
   *       404:
   *         description: Запись не найдена
   */
  router.get("/:id", tutors.findOne);

  /**
   * @openapi
   * /api/tutors/{id}:
   *   put:
   *     summary: Обновление репетитора по идентификатору
   *     tags:
   *       - Tutor
   *     parameters:
   *       - in: path
   *         name: id
   *         description: Идентификатор записи
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Tutor'
   *     responses:
   *       200:
   *         description: Запись обновлена
   *       404:
   *         description: Запись не найдена
   */
  router.put("/:id", tutors.update);

  /**
   * @openapi
   * /api/tutors/{id}:
   *   delete:
   *     summary: Удаление репетитора по идентификатору
   *     tags:
   *       - Tutor
   *     parameters:
   *       - in: path
   *         name: id
   *         description: Идентификатор записи
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Запись удалена
   *       404:
   *         description: Запись не найдена
   */
  router.delete("/:id", tutors.delete);

  /**
   * @openapi
   * /api/tutors:
   *   delete:
   *     summary: Удаление всех репетиторов
   *     tags:
   *       - Tutor
   *     responses:
   *       200:
   *         description: Количество удалённых записей
   */
  router.delete("/", tutors.deleteAll);

  app.use("/api/tutors", router);
};
