const { QueryTypes } = require("sequelize");
const db = require("../models");
const Payment = db.payment;

// Создание новой записи
exports.create = async (req, res) => {
  try {
    const data = await Payment.create({
      lessonId: req.body.lessonId,
      paymentDate: req.body.paymentDate,
      amount: req.body.amount,
      method: req.body.method,
      status: req.body.status
    });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ошибка при создании платежа" });
  }
};

// Получение всех записей
exports.findAll = async (req, res) => {
  try {
    const data = await Payment.findAll({ order: [["id", "ASC"]] });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ошибка при получении списка" });
  }
};

// Получение записи по идентификатору
exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    const data = await Payment.findByPk(id);
    if (!data) {
      return res.status(404).send({ message: `Запись с id=${id} не найдена` });
    }
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// Обновление записи по идентификатору
exports.update = async (req, res) => {
  const id = req.params.id;
  try {
    const num = await Payment.update(req.body, { where: { id: id } });
    if (num[0] === 1) {
      res.send({ message: "Запись успешно обновлена" });
    } else {
      res.status(404).send({ message: `Запись с id=${id} не найдена` });
    }
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// Удаление записи по идентификатору
exports.delete = async (req, res) => {
  const id = req.params.id;
  try {
    const num = await Payment.destroy({ where: { id: id } });
    if (num === 1) {
      res.send({ message: "Запись успешно удалена" });
    } else {
      res.status(404).send({ message: `Запись с id=${id} не найдена` });
    }
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// Удаление всех записей (использовать с осторожностью)
exports.deleteAll = async (req, res) => {
  try {
    const num = await Payment.destroy({ where: {} });
    res.send({ message: `Удалено записей: ${num}` });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// Неоплаченные (просроченные) платежи
exports.getOverduePayments = async (req, res) => {
  try {
    const records = await db.sequelize.query(
      `SELECT p.id,
              p.amount,
              p.status,
              l.lesson_date,
              t.full_name  AS tutor_name,
              st.full_name AS student_name
         FROM payments p
         JOIN lessons l   ON l.id  = p.lesson_id
         JOIN tutors t    ON t.id  = l.tutor_id
         JOIN students st ON st.id = l.student_id
        WHERE p.status = 'Ожидает'
          AND l.lesson_date < CURRENT_DATE
        ORDER BY l.lesson_date`,
      {
        type: QueryTypes.SELECT
      }
    );
    res.send(records);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};
