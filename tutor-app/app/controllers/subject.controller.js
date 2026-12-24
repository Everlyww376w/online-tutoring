const { QueryTypes } = require("sequelize");
const db = require("../models");
const Subject = db.subject;

// Создание новой записи
exports.create = async (req, res) => {
  try {
    const data = await Subject.create({
      name: req.body.name,
      description: req.body.description
    });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ошибка при создании предмета" });
  }
};

// Получение всех записей
exports.findAll = async (req, res) => {
  try {
    const data = await Subject.findAll({ order: [["id", "ASC"]] });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ошибка при получении списка" });
  }
};

// Получение записи по идентификатору
exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    const data = await Subject.findByPk(id);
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
    const num = await Subject.update(req.body, { where: { id: id } });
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
    const num = await Subject.destroy({ where: { id: id } });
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
    const num = await Subject.destroy({ where: {} });
    res.send({ message: `Удалено записей: ${num}` });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// Репетиторы, преподающие предмет (маппинг на модель Tutor)
exports.getSubjectTutors = async (req, res) => {
  try {
    const id = req.params.id;
    const records = await db.sequelize.query(
      `SELECT t.*
         FROM tutors t
         JOIN tutorsubjects ts ON ts.tutor_id = t.id
        WHERE ts.subject_id = :id
        ORDER BY t.rate`,
      {
        replacements: { id },
        type: QueryTypes.SELECT,
        model: db.tutor,
        mapToModel: true
      }
    );
    res.send(records);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};
