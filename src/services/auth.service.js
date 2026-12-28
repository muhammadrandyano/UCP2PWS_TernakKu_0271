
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

const login = async ({ email, password }) => {
  // Cari user berdasarkan email
  const user = await User.findOne({
    where: { email }
  });

  if (!user) {
    throw new Error('Email atau password salah');
  }

  // Verifikasi password
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error('Email atau password salah');
  }

  // Pastikan JWT_SECRET tersedia
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET belum dikonfigurasi');
  }

  // Buat token JWT
  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '1d'
    }
  );

  return {
    user: {
      id: user.id,
      nama: user.nama,
      email: user.email,
      role: user.role
    },
    token
  };
};

module.exports = {
  register,
  login
};
