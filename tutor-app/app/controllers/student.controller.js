const db = require("../models");
const Student = db.student;

// Создание новой записи
exports.create = async (req, res) => {
  try {
    const data = await Student.create({
      fullName: req.body.fullName,
      phone: req.body.phone,
      email: req.body.email
    });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ошибка при создании ученика" });
  }
};

// Получение всех записей
exports.findAll = async (req, res) => {
  try {
    const data = await Student.findAll({ order: [["id", "ASC"]] });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ошибка при получении списка" });
  }
};

// Получение записи по идентификатору
exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    const data = await Student.findByPk(id);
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
    const num = await Student.update(req.body, { where: { id: id } });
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
    const num = await Student.destroy({ where: { id: id } });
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
    const num = await Student.destroy({ where: {} });
    res.send({ message: `Удалено записей: ${num}` });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};
