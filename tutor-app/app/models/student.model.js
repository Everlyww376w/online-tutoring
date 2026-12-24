module.exports = (sequelize, Sequelize) => {
  const Student = sequelize.define("student", {
    fullName: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    phone: {
      type: Sequelize.STRING(20),
      allowNull: false,
      unique: true
    },
    email: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true,
      validate: { isEmail: true }
    }
  });

  return Student;
};
