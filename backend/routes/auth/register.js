const express = require('express');
const router = express.Router();
const User = require('../../models/user');
const { validateRegister } = require('../../utils/validation');

router.post('/', validateRegister, async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });

    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    if (error.message === 'Email already exists') {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }
    next(error);
  }
});

module.exports = router;

