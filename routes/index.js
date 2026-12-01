const router = require("express").Router();

const NotFoundError = require("../errors/not-found-err");
const { createUser, login } = require("../controllers/users");
const clothingItemsRouter = require("./clothingItems");
const usersRouter = require("./users");
const {
  validateLogin,
  validateUserBody,
} = require("../middlewares/validation");

router.post("/signup", validateUserBody, createUser);
router.post("/signin", validateLogin, login);
router.use("/users", usersRouter);
router.use("/items", clothingItemsRouter);

router.use((req, res, next) => {
  next(new NotFoundError("The route is not found"));
});

module.exports = router;
