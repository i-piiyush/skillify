const express = require("express");
const {
  googleRedirectController,
  googleCallbackController,
  logoutController,
  getUserController,
} = require("../controllers/authController");
const verifyToken = require("../middlewares/auth");
const router = express.Router();

router.get("/google", googleRedirectController);
router.get("/google/callback", googleCallbackController);
router.post("/logout", logoutController);
router.get("/login/success", verifyToken, getUserController);

module.exports = router;
