module.exports = (db) => {
  // Репетитор -> Направление репетитора (1:N)
  db.tutor.hasMany(db.tutorSubject, {
    foreignKey: "tutorId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
  });
  db.tutorSubject.belongsTo(db.tutor, { foreignKey: "tutorId" });

  // Предмет -> Направление репетитора (1:N)
  db.subject.hasMany(db.tutorSubject, {
    foreignKey: "subjectId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
  });
  db.tutorSubject.belongsTo(db.subject, { foreignKey: "subjectId" });

  // Репетитор -> Занятие (1:N)
  db.tutor.hasMany(db.lesson, {
    foreignKey: "tutorId",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE"
  });
  db.lesson.belongsTo(db.tutor, { foreignKey: "tutorId" });

  // Ученик -> Занятие (1:N)
  db.student.hasMany(db.lesson, {
    foreignKey: "studentId",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE"
  });
  db.lesson.belongsTo(db.student, { foreignKey: "studentId" });

  // Предмет -> Занятие (1:N)
  db.subject.hasMany(db.lesson, {
    foreignKey: "subjectId",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE"
  });
  db.lesson.belongsTo(db.subject, { foreignKey: "subjectId" });

  // Занятие -> Оплата (1:0..1)
  db.lesson.hasOne(db.payment, {
    foreignKey: "lessonId",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE"
  });
  db.payment.belongsTo(db.lesson, { foreignKey: "lessonId" });
};
