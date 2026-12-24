/**
 * @openapi
 * components:
 *   schemas:
 *     Subject:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         id: { type: integer, example: 1 }
 *         name: { type: string, example: "Математика" }
 *         description: { type: string, example: "Школьный курс, 5–11 класс" }
 *     Tutor:
 *       type: object
 *       required:
 *         - fullName
 *         - phone
 *         - email
 *         - rate
 *       properties:
 *         id: { type: integer, example: 1 }
 *         fullName: { type: string, example: "Иванова Мария Сергеевна" }
 *         phone: { type: string, example: "+7-912-345-67-89" }
 *         email: { type: string, example: "ivanova@example.com" }
 *         education: { type: string, example: "МГУ, математический факультет" }
 *         experience: { type: integer, example: 7 }
 *         rate: { type: number, example: 1500.00 }
 *         description: { type: string, example: "Подготовка к ЕГЭ и ОГЭ по математике" }
 *     Student:
 *       type: object
 *       required:
 *         - fullName
 *         - phone
 *         - email
 *       properties:
 *         id: { type: integer, example: 1 }
 *         fullName: { type: string, example: "Петров Алексей Дмитриевич" }
 *         phone: { type: string, example: "+7-912-555-11-22" }
 *         email: { type: string, example: "petrov@example.com" }
 *     Lesson:
 *       type: object
 *       required:
 *         - tutorId
 *         - studentId
 *         - subjectId
 *         - lessonDate
 *         - startTime
 *       properties:
 *         id: { type: integer, example: 1 }
 *         tutorId: { type: integer, example: 1 }
 *         studentId: { type: integer, example: 1 }
 *         subjectId: { type: integer, example: 1 }
 *         lessonDate: { type: string, example: "2025-12-15" }
 *         startTime: { type: string, example: "16:00" }
 *         duration: { type: integer, example: 60 }
 *         meetingLink: { type: string, example: "https://meet.example.com/abc123" }
 *         status: { type: string, example: "Запланировано" }
 *     Payment:
 *       type: object
 *       required:
 *         - lessonId
 *         - paymentDate
 *         - amount
 *         - method
 *       properties:
 *         id: { type: integer, example: 1 }
 *         lessonId: { type: integer, example: 1 }
 *         paymentDate: { type: string, example: "2025-12-15" }
 *         amount: { type: number, example: 1500.00 }
 *         method: { type: string, example: "Карта" }
 *         status: { type: string, example: "Оплачен" }
 *     TutorSubject:
 *       type: object
 *       required:
 *         - tutorId
 *         - subjectId
 *       properties:
 *         id: { type: integer, example: 1 }
 *         tutorId: { type: integer, example: 1 }
 *         subjectId: { type: integer, example: 1 }
 */