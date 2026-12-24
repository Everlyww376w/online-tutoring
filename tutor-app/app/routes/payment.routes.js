module.exports = (app) => {
  const payments = require("../controllers/payment.controller.js");
  const router = require("express").Router();

  /**
   * @openapi
   * /api/payments:
   *   post:
   *     summary: Создание нового платежа
   *     tags:
   *       - Payment
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Payment'
   *     responses:
   *       200:
   *         description: Созданная запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Payment'
   */
  router.post("/", payments.create);

  /**
   * @openapi
   * /api/payments:
   *   get:
   *     summary: Получение списка всех платежей
   *     tags:
   *       - Payment
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Payment'
   */
  router.get("/", payments.findAll);

  /**
   * @openapi
   * /api/payments/overdue:
   *   get:
   *     summary: Получение неоплаченных (просроченных) платежей
   *     tags:
   *       - Payment
   *     responses:
   *       200:
   *         description: Результат выполнения запроса
   */
  router.get("/overdue", payments.getOverduePayments);

  /**
   * @openapi
   * /api/payments/{id}:
   *   get:
   *     summary: Получение платежа по идентификатору
   *     tags:
   *       - Payment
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
   *               $ref: '#/components/schemas/Payment'
   *       404:
   *         description: Запись не найдена
   */
  router.get("/:id", payments.findOne);

  /**
   * @openapi
   * /api/payments/{id}:
   *   put:
   *     summary: Обновление платежа по идентификатору
   *     tags:
   *       - Payment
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
   *             $ref: '#/components/schemas/Payment'
   *     responses:
   *       200:
   *         description: Запись обновлена
   *       404:
   *         description: Запись не найдена
   */
  router.put("/:id", payments.update);

  /**
   * @openapi
   * /api/payments/{id}:
   *   delete:
   *     summary: Удаление платежа по идентификатору
   *     tags:
   *       - Payment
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
  router.delete("/:id", payments.delete);

  /**
   * @openapi
   * /api/payments:
   *   delete:
   *     summary: Удаление всех платежей
   *     tags:
   *       - Payment
   *     responses:
   *       200:
   *         description: Количество удалённых записей
   */
  router.delete("/", payments.deleteAll);

  app.use("/api/payments", router);
};
