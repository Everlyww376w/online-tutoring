module.exports = (app) => {
  const subjects = require("../controllers/subject.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/subjects:
   *   post:
   *     summary: Создание нового предмета
   *     tags:
   *       - Subject
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Subject'
   *     responses:
   *       200:
   *         description: Созданная запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Subject'
   */
  router.post("/", subjects.create);

  /**
   * @openapi
   * /api/subjects:
   *   get:
   *     summary: Получение списка всех предметов
   *     tags:
   *       - Subject
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Subject'
   */
  router.get("/", subjects.findAll);

  /**
   * @openapi
   * /api/subjects/{id}/tutors:
   *   get:
   *     summary: Получение репетиторов предмета
   *     tags:
   *       - Subject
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
  router.get("/:id/tutors", subjects.getSubjectTutors);

  /**
   * @openapi
   * /api/subjects/{id}:
   *   get:
   *     summary: Получение предмета по идентификатору
   *     tags:
   *       - Subject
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
   *               $ref: '#/components/schemas/Subject'
   *       404:
   *         description: Запись не найдена
   */
  router.get("/:id", subjects.findOne);

  /**
   * @openapi
   * /api/subjects/{id}:
   *   put:
   *     summary: Обновление предмета по идентификатору
   *     tags:
   *       - Subject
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
   *             $ref: '#/components/schemas/Subject'
   *     responses:
   *       200:
   *         description: Запись обновлена
   *       404:
   *         description: Запись не найдена
   */
  router.put("/:id", subjects.update);

  /**
   * @openapi
   * /api/subjects/{id}:
   *   delete:
   *     summary: Удаление предмета по идентификатору
   *     tags:
   *       - Subject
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
  router.delete("/:id", subjects.delete);

  /**
   * @openapi
   * /api/subjects:
   *   delete:
   *     summary: Удаление всех предметов
   *     tags:
   *       - Subject
   *     responses:
   *       200:
   *         description: Количество удалённых записей
   */
  router.delete("/", subjects.deleteAll);

  app.use("/api/subjects", router);
};
