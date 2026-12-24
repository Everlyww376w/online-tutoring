module.exports = (app) => {
  const tutorSubjects = require("../controllers/tutorsubject.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/tutorsubjects:
   *   post:
   *     summary: Создание нового направления репетитора
   *     tags:
   *       - TutorSubject
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/TutorSubject'
   *     responses:
   *       200:
   *         description: Созданная запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/TutorSubject'
   */
  router.post("/", tutorSubjects.create);

  /**
   * @openapi
   * /api/tutorsubjects:
   *   get:
   *     summary: Получение списка всех направлений репетитора
   *     tags:
   *       - TutorSubject
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/TutorSubject'
   */
  router.get("/", tutorSubjects.findAll);

  /**
   * @openapi
   * /api/tutorsubjects/{id}:
   *   get:
   *     summary: Получение направления репетитора по идентификатору
   *     tags:
   *       - TutorSubject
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
   *               $ref: '#/components/schemas/TutorSubject'
   *       404:
   *         description: Запись не найдена
   */
  router.get("/:id", tutorSubjects.findOne);

  /**
   * @openapi
   * /api/tutorsubjects/{id}:
   *   put:
   *     summary: Обновление направления репетитора по идентификатору
   *     tags:
   *       - TutorSubject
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
   *             $ref: '#/components/schemas/TutorSubject'
   *     responses:
   *       200:
   *         description: Запись обновлена
   *       404:
   *         description: Запись не найдена
   */
  router.put("/:id", tutorSubjects.update);

  /**
   * @openapi
   * /api/tutorsubjects/{id}:
   *   delete:
   *     summary: Удаление направления репетитора по идентификатору
   *     tags:
   *       - TutorSubject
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
  router.delete("/:id", tutorSubjects.delete);

  /**
   * @openapi
   * /api/tutorsubjects:
   *   delete:
   *     summary: Удаление всех направлений репетитора
   *     tags:
   *       - TutorSubject
   *     responses:
   *       200:
   *         description: Количество удалённых записей
   */
  router.delete("/", tutorSubjects.deleteAll);

  app.use("/api/tutorsubjects", router);
};
