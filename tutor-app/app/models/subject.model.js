module.exports = (sequelize, Sequelize) => {
  const Subject = sequelize.define("subject", {
    name: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true
    },
    description: {
      type: Sequelize.STRING(256)
    }
  });

  return Subject;
};
