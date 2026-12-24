module.exports = (app) => {
  const students = require("../controllers/student.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/students:
   *   post:
   *     summary: Создание нового ученика
   *     tags:
   *       - Student
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Student'
   *     responses:
   *       200:
   *         description: Созданная запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Student'
   */
  router.post("/", students.create);

  /**
   * @openapi
   * /api/students:
   *   get:
   *     summary: Получение списка всех учеников
   *     tags:
   *       - Student
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Student'
   */
  router.get("/", students.findAll);

  /**
   * @openapi
   * /api/students/{id}:
   *   get:
   *     summary: Получение ученика по идентификатору
   *     tags:
   *       - Student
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
   *               $ref: '#/components/schemas/Student'
   *       404:
   *         description: Запись не найдена
   */
  router.get("/:id", students.findOne);

  /**
   * @openapi
   * /api/students/{id}:
   *   put:
   *     summary: Обновление ученика по идентификатору
   *     tags:
   *       - Student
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
   *             $ref: '#/components/schemas/Student'
   *     responses:
   *       200:
   *         description: Запись обновлена
   *       404:
   *         description: Запись не найдена
   */
  router.put("/:id", students.update);

  /**
   * @openapi
   * /api/students/{id}:
   *   delete:
   *     summary: Удаление ученика по идентификатору
   *     tags:
   *       - Student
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
  router.delete("/:id", students.delete);

  /**
   * @openapi
   * /api/students:
   *   delete:
   *     summary: Удаление всех учеников
   *     tags:
   *       - Student
   *     responses:
   *       200:
   *         description: Количество удалённых записей
   */
  router.delete("/", students.deleteAll);

  app.use("/api/students", router);
};
