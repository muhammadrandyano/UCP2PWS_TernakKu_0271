
const authService = require('../services/auth.service');

const register = async (req, res) => {
  try {
    const { nama, email, password } = req.body;

    const user = await authService.register({
      nama,
      email,
      password
    });

    return res.status(201).json({
      success: true,
      message: 'Registrasi berhasil',
      data: user
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};