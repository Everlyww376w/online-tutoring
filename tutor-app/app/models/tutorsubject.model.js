module.exports = (sequelize, Sequelize) => {
  const TutorSubject = sequelize.define("tutorsubject", {
    tutorId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    subjectId: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  }, {
    indexes: [
      {
        unique: true,
        fields: ["tutorId", "subjectId"]
      }
    ]
  });

  return TutorSubject;
};
