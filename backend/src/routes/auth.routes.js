const express = require("express");
const { googleRedirectController, googleCallbackController, logoutController } = require("../controllers/authController");
const router = express.Router();

router.get("/google",googleRedirectController)
router.get("/google/callback",googleCallbackController)
router.post("/logout",logoutController)

module.exports = router