const users = require('../model/userModel');
const jwt = require('jsonwebtoken');

// ---------------- REGISTER ----------------
exports.registerController = async (req, res) => {
  const { username, email, password } = req.body;
  console.log(username, email, password);

  try {
    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return res.status(400).json('Already registered user!!');
    }

    const newUser = new users({
      username,
      email,
      password,
      profile: '',
      bio: '',
    });

    await newUser.save();
    res.status(200).json(newUser);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ---------------- LOGIN ----------------
exports.loginController = async (req, res) => {
  const { email, password } = req.body;
  console.log(email, password);

  try {
    const existingUser = await users.findOne({ email });

    if (!existingUser) {
      return res.status(404).json('Incorrect email ID.');
    }

    if (existingUser.password !== password) {
      return res.status(401).json('Incorrect password.');
    }

    const token = jwt.sign({ userMail: existingUser.email }, 'secretKey');
    res.status(200).json({ existingUser, token });
  } catch (err) {
    res.status(500).json(err);
  }
};

// ---------------- GOOGLE LOGIN ----------------
exports.googleLoginController = async (req, res) => {
  const { username, email, password, photo } = req.body;
  console.log(username, email, password, photo);

  try {
    let existingUser = await users.findOne({ email });

    if (!existingUser) {
      // Create new Google user if not found
      existingUser = new users({
        username,
        email,
        password,
        profile: photo,
        bio: '',
      });
      await existingUser.save();
    }

    // Generate token
    const token = jwt.sign({ userMail: existingUser.email }, 'secretKey');
    res.status(200).json({ existingUser, token });
  } catch (err) {
    console.error('Google Login Error:', err);
    res.status(500).json('Something went wrong during Google login.');
  }
};
