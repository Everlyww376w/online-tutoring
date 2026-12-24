module.exports = (sequelize, Sequelize) => {
  const Tutor = sequelize.define("tutor", {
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
    },
    education: {
      type: Sequelize.STRING(256)
    },
    experience: {
      type: Sequelize.INTEGER,
      validate: { min: 0, max: 60 }
    },
    rate: {
      type: Sequelize.DECIMAL(8, 2),
      allowNull: false,
      validate: { min: 0.01 }
    },
    description: {
      type: Sequelize.STRING(256)
    }
  });

  return Tutor;
};
