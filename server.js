const express = require("express");
const app = express();
const path = require("path");
const db = require("./config/db");
const saveItem = require("./Routes/saveItem");
require("dotenv").config();
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


const PORT = process.env.PORT || 5000;

db();

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/items", saveItem);

app.use(express.json());

app.listen(PORT, () => {
  console.log(`App is running on ${PORT}`);
});
