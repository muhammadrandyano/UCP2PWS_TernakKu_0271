
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const register = async ({ nama, email, password }) => {
  // Cek apakah email sudah digunakan
  const existingUser = await User.findOne({
    where: { email }
  });

  if (existingUser) {
    throw new Error('Email sudah terdaftar');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 12);

  // Buat user baru
  const user = await User.create({
    nama,
    email,
    password: hashedPassword
  });

  // Hilangkan password dari response
  const userData = user.toJSON();
  delete userData.password;

  return userData;
};