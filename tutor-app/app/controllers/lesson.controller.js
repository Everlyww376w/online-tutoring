const { QueryTypes } = require("sequelize");
const db = require("../models");
const Lesson = db.lesson;

// Создание новой записи
exports.create = async (req, res) => {
  try {
    const data = await Lesson.create({
      tutorId: req.body.tutorId,
      studentId: req.body.studentId,
      subjectId: req.body.subjectId,
      lessonDate: req.body.lessonDate,
      startTime: req.body.startTime,
      duration: req.body.duration,
      meetingLink: req.body.meetingLink,
      status: req.body.status
    });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ошибка при создании занятия" });
  }
};

// Получение всех записей
exports.findAll = async (req, res) => {
  try {
    const data = await Lesson.findAll({ order: [["id", "ASC"]] });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ошибка при получении списка" });
  }
};

// Получение записи по идентификатору
exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    const data = await Lesson.findByPk(id);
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
    const num = await Lesson.update(req.body, { where: { id: id } });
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
    const num = await Lesson.destroy({ where: { id: id } });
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
    const num = await Lesson.destroy({ where: {} });
    res.send({ message: `Удалено записей: ${num}` });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// Название предмета занятия (raw query с подстановкой)
exports.getLessonSubjectName = async (req, res) => {
  try {
    const id = req.params.id;
    const records = await db.sequelize.query(
      `SELECT s.name AS subject_name
         FROM subjects s
         JOIN lessons l ON l.subject_id = s.id
        WHERE l.id = :id`,
      {
        replacements: { id },
        type: QueryTypes.SELECT
      }
    );
    if (!records.length) {
      return res.status(404).send({ message: `Занятие с id=${id} не найдено` });
    }
    res.send(records[0]);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// Полная запись предмета занятия (маппинг на модель Subject)
exports.getLessonSubject = async (req, res) => {
  try {
    const id = req.params.id;
    const records = await db.sequelize.query(
      `SELECT s.*
         FROM subjects s
         JOIN lessons l ON l.subject_id = s.id
        WHERE l.id = :id`,
      {
        replacements: { id },
        type: QueryTypes.SELECT,
        model: db.subject,
        mapToModel: true
      }
    );
    if (!records.length) {
      return res.status(404).send({ message: `Занятие с id=${id} не найдено` });
    }
    res.send(records[0]);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};
