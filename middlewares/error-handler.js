const BadRequestError = require("../errors/bad-request-err");
const ConflictError = require("../errors/conflict-err");
const NotFoundError = require("../errors/not-found-err");
const UnauthorizedError = require("../errors/unauthorized-err");

module.exports = (err, req, res, next) => {
  console.error(err);

  let error = err;

  if (err.code === 11000) {
    error = new ConflictError("Email already exists");
  } else if (err.name === "ValidationError" || err.name === "CastError") {
    error = new BadRequestError("Invalid data");
  } else if (err.name === "DocumentNotFoundError") {
    error = new NotFoundError("Requested resource not found");
  } else if (err.name === "UnauthorizedError") {
    error = new UnauthorizedError("Invalid email or password");
  }

  const { statusCode = 500, message } = error;
  return res.status(statusCode).send({
    message: statusCode === 500 ? "An error occurred on the server" : message,
  });
};
