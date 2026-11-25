const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { errors } = require("celebrate");
require("dotenv").config();

const mainRouter = require("./routes/index");

const errorHandler = require("./middlewares/error-handler");
const NotFoundError = require("./errors/not-found-err");

const { requestLogger, errorLogger } = require("./middlewares/logger");
const app = express();
const { PORT = 3001 } = process.env;

mongoose.connect("mongodb://127.0.0.1:27017/wtwr_db").catch(console.error);

app.use(express.json());
app.use(cors());
app.use(requestLogger);
app.use("/", mainRouter);
app.use(errorLogger);
app.use(errors());
app.use(errorHandler);

app.use((req, res, next) => {
  next(new NotFoundError("The route is not found"));
});

app.listen(PORT);
