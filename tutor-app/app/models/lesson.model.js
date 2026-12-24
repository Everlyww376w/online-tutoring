module.exports = (sequelize, Sequelize) => {
  const Lesson = sequelize.define("lesson", {
    tutorId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    studentId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    subjectId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    lessonDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    startTime: {
      type: Sequelize.TIME,
      allowNull: false
    },
    duration: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 60,
      validate: { min: 15, max: 480 }
    },
    meetingLink: {
      type: Sequelize.STRING(255)
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "Запланировано",
      validate: { isIn: [["Запланировано", "Проведено", "Отменено"]] }
    }
  });

  return Lesson;
};
