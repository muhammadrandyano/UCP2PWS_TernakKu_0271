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

const updateHewan = async (id, userId, data) => {
  const hewan = await getHewanById(id, userId);

  if (!hewan) return null;

  const allowedFields = ['nama', 'jenis', 'umur', 'harga', 'status'];
  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  await hewan.update(updateData);

  return hewan;
};

const deleteHewan = async (id, userId) => {
  const hewan = await getHewanById(id, userId);

  if (!hewan) return false;

  await hewan.destroy();

  return true;
};

module.exports = {
  createHewan,
  getAllHewan,
  getHewanById,
  updateHewan,
  deleteHewan
};