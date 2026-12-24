require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "Welcome to tutor-app application." });
});

require("./app/routes/subject.routes.js")(app);
require("./app/routes/tutor.routes.js")(app);
require("./app/routes/student.routes.js")(app);
require("./app/routes/lesson.routes.js")(app);
require("./app/routes/payment.routes.js")(app);
require("./app/routes/tutorsubject.routes.js")(app);


const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Tutor API — платформа онлайн-репетиторства",
      version: "1.0.0",
      description: "REST API базы данных онлайн-репетиторства"
    },
    servers: [
      {
        url: "http://localhost:6868"
      }
    ]
  },
  apis: ["./app/routes/*.js"]
};

const specs = swaggerJsdoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
