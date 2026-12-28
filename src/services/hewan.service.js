const { Hewan } = require('../models');

const createHewan = async (data, userId) => {
  return await Hewan.create({
    nama: data.nama,
    jenis: data.jenis,
    umur: data.umur,
    harga: data.harga,
    status: data.status || 'tersedia',
    userId
  });
};

const getAllHewan = async (userId) => {
  return await Hewan.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']]
  });
};

const getHewanById = async (id, userId) => {
  return await Hewan.findOne({
    where: { id, userId }
  });
};