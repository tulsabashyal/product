const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// Route for user signup
router.post("/signup/post", userController.signup);

// Route for user login
router.post("/login", userController.login);
router.get("/logout", userController.logout);

module.exports = router;
