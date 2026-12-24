const { QueryTypes } = require("sequelize");
const db = require("../models");
const Tutor = db.tutor;

// Создание новой записи
exports.create = async (req, res) => {
  try {
    const data = await Tutor.create({
      fullName: req.body.fullName,
      phone: req.body.phone,
      email: req.body.email,
      education: req.body.education,
      experience: req.body.experience,
      rate: req.body.rate,
      description: req.body.description
    });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ошибка при создании репетитора" });
  }
};

// Получение всех записей
exports.findAll = async (req, res) => {
  try {
    const data = await Tutor.findAll({ order: [["id", "ASC"]] });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ошибка при получении списка" });
  }
};

// Получение записи по идентификатору
exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    const data = await Tutor.findByPk(id);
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
    const num = await Tutor.update(req.body, { where: { id: id } });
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
    const num = await Tutor.destroy({ where: { id: id } });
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
    const num = await Tutor.destroy({ where: {} });
    res.send({ message: `Удалено записей: ${num}` });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// Предметы репетитора (маппинг на модель Subject)
exports.getTutorSubjects = async (req, res) => {
  try {
    const id = req.params.id;
    const records = await db.sequelize.query(
      `SELECT s.*
         FROM subjects s
         JOIN tutorsubjects ts ON ts.subject_id = s.id
        WHERE ts.tutor_id = :id
        ORDER BY s.name`,
      {
        replacements: { id },
        type: QueryTypes.SELECT,
        model: db.subject,
        mapToModel: true
      }
    );
    res.send(records);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// Расписание репетитора на дату
exports.getTutorSchedule = async (req, res) => {
  try {
    const id = req.params.id;
    const date = req.query.date;
    const records = await db.sequelize.query(
      `SELECT l.id,
              l.start_time,
              l.duration,
              s.name       AS subject_name,
              st.full_name AS student_name,
              l.status
         FROM lessons l
         JOIN subjects s  ON s.id  = l.subject_id
         JOIN students st ON st.id = l.student_id
        WHERE l.tutor_id = :id
          AND l.lesson_date = :date
        ORDER BY l.start_time`,
      {
        replacements: { id, date },
        type: QueryTypes.SELECT
      }
    );
    res.send(records);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// Статистика репетитора за период (from, to)
exports.getTutorStats = async (req, res) => {
  try {
    const id = req.params.id;
    const { from, to } = req.query;
    const records = await db.sequelize.query(
      `SELECT COUNT(*)                                    AS total,
              COUNT(*) FILTER (WHERE l.status = 'Проведено') AS done,
              COUNT(*) FILTER (WHERE l.status = 'Отменено')  AS canceled,
              COALESCE(SUM(p.amount) FILTER (WHERE p.status = 'Оплачен'), 0)
                AS revenue
         FROM lessons l
         LEFT JOIN payments p ON p.lesson_id = l.id
        WHERE l.tutor_id = :id
          AND l.lesson_date BETWEEN :from AND :to`,
      {
        replacements: { id, from, to },
        type: QueryTypes.SELECT
      }
    );
    res.send(records[0]);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};
