const jwt = require("jsonwebtoken");
const { google } = require("googleapis");
const userModel = require("../models/user.model");

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

// Helper to create JWT
const createToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1h" });

const googleRedirectController = (req, res) => {
  const scopes = [
    "https://www.googleapis.com/auth/userinfo.profile",
    "https://www.googleapis.com/auth/userinfo.email",
  ];
  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: scopes,
  });
  res.redirect(url);
};

const googleCallbackController = async (req, res) => {
  try {
    const { code } = req.query;
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    //get user info
    const oAuth2 = google.oauth2({ version: "v2", auth: oauth2Client });
    const { data } = await oAuth2.userinfo.get();

    //find or create user

    let user = await userModel.findOne({ email: data.email });
    if (!user) {
      user = await userModel.create({
        name: data.name,
        email: data.email,
      });
    }

    const token = createToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    // Redirect back to frontend
    res.redirect(`${process.env.CLIENT_URL}/`);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "google auth failed",
    });
  }
};
const logoutController = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });
  res.json({ message: "Logged out" });
};

const getUserController = (req, res) => {
  if (req.user) {
    res.status(200).json({
      success: true,
      message: "User authenticated successfully",
      user: req.user,
    });
  } else {
    res.status(401).json({
      success: false,
      message: "Not authenticated",
    });
  }
};

const userPrefrenceController = async (req, res) => {
  try {
    const { language, level, domain } = req.body;
    const user = req.user;

    if (!language || !level || !domain) {
      return res.status(400).json({
        message: "invalid or incomplete fields",
      });
    }
    if (!user) {
      return res.status(400).json({
        message: "user not authentiated",
      });
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      user._id,
      {
        langauge: language.toLowerCase(),
        level: level.toLowerCase(),
        domain: domain,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      message: "user updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
    });
  }
};
module.exports = {
  googleCallbackController,
  googleRedirectController,
  logoutController,
  getUserController,
  userPrefrenceController,
};
