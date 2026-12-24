module.exports = (sequelize, Sequelize) => {
  const Payment = sequelize.define("payment", {
    lessonId: {
      type: Sequelize.INTEGER,
      allowNull: false,
      unique: true
    },
    paymentDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    amount: {
      type: Sequelize.DECIMAL(8, 2),
      allowNull: false,
      validate: { min: 0.01 }
    },
    method: {
      type: Sequelize.STRING(20),
      allowNull: false
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "Ожидает",
      validate: { isIn: [["Ожидает", "Оплачен", "Возвращён"]] }
    }
  });

  return Payment;
};
