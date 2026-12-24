module.exports = (app) => {
  const lessons = require("../controllers/lesson.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/lessons:
   *   post:
   *     summary: Создание нового занятия
   *     tags:
   *       - Lesson
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Lesson'
   *     responses:
   *       200:
   *         description: Созданная запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Lesson'
   */
  router.post("/", lessons.create);

  /**
   * @openapi
   * /api/lessons:
   *   get:
   *     summary: Получение списка всех занятий
   *     tags:
   *       - Lesson
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Lesson'
   */
  router.get("/", lessons.findAll);

  /**
   * @openapi
   * /api/lessons/{id}/subjectname:
   *   get:
   *     summary: Получение названия предмета занятия
   *     tags:
   *       - Lesson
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
  router.get("/:id/subjectname", lessons.getLessonSubjectName);

  /**
   * @openapi
   * /api/lessons/{id}/subject:
   *   get:
   *     summary: Получение предмета занятия (полная запись)
   *     tags:
   *       - Lesson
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
  router.get("/:id/subject", lessons.getLessonSubject);

  /**
   * @openapi
   * /api/lessons/{id}:
   *   get:
   *     summary: Получение занятия по идентификатору
   *     tags:
   *       - Lesson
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
   *               $ref: '#/components/schemas/Lesson'
   *       404:
   *         description: Запись не найдена
   */
  router.get("/:id", lessons.findOne);

  /**
   * @openapi
   * /api/lessons/{id}:
   *   put:
   *     summary: Обновление занятия по идентификатору
   *     tags:
   *       - Lesson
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
   *             $ref: '#/components/schemas/Lesson'
   *     responses:
   *       200:
   *         description: Запись обновлена
   *       404:
   *         description: Запись не найдена
   */
  router.put("/:id", lessons.update);

  /**
   * @openapi
   * /api/lessons/{id}:
   *   delete:
   *     summary: Удаление занятия по идентификатору
   *     tags:
   *       - Lesson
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
  router.delete("/:id", lessons.delete);

  /**
   * @openapi
   * /api/lessons:
   *   delete:
   *     summary: Удаление всех занятий
   *     tags:
   *       - Lesson
   *     responses:
   *       200:
   *         description: Количество удалённых записей
   */
  router.delete("/", lessons.deleteAll);

  app.use("/api/lessons", router);
};
