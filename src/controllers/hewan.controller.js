const hewanService = require('../services/hewan.service');

const validateHewan = (data, partial = false) => {
  const fields = ['nama', 'jenis', 'umur', 'harga', 'status'];

  for (const field of fields) {
    if (!partial && data[field] === undefined && field !== 'status') {
      return `${field} wajib diisi`;
    }
  }

  if (data.nama !== undefined &&
      (typeof data.nama !== 'string' || !data.nama.trim())) {
    return 'Nama hewan tidak valid';
  }

  if (data.jenis !== undefined &&
      (typeof data.jenis !== 'string' || !data.jenis.trim())) {
    return 'Jenis hewan tidak valid';
  }

  if (data.umur !== undefined &&
      (!Number.isInteger(Number(data.umur)) || Number(data.umur) < 0)) {
    return 'Umur harus berupa angka bulat minimal 0';
  }

  if (data.harga !== undefined &&
      (!Number.isFinite(Number(data.harga)) || Number(data.harga) <= 0)) {
    return 'Harga harus berupa angka lebih dari 0';
  }

  if (data.status !== undefined &&
      !['tersedia', 'terjual'].includes(data.status)) {
    return 'Status harus tersedia atau terjual';
  }

  return null;
};

// CREATE
const createHewan = async (req, res) => {
  try {
    const validationError = validateHewan(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    const hewan = await hewanService.createHewan(
      req.body,
      req.user.id
    );

    return res.status(201).json({
      success: true,
      message: 'Hewan berhasil ditambahkan',
      data: hewan
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// READ ALL
const getAllHewan = async (req, res) => {
  try {
    const hewan = await hewanService.getAllHewan(req.user.id);

    return res.status(200).json({
      success: true,
      message: 'Berhasil mengambil semua data hewan',
      data: hewan
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// READ DETAIL
const getHewanById = async (req, res) => {
  try {
    const hewan = await hewanService.getHewanById(
      req.params.id,
      req.user.id
    );

    if (!hewan) {
      return res.status(404).json({
        success: false,
        message: 'Hewan tidak ditemukan'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Berhasil mengambil detail hewan',
      data: hewan
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE
const updateHewan = async (req, res) => {
  try {
    const validationError = validateHewan(req.body, true);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    const hewan = await hewanService.updateHewan(
      req.params.id,
      req.user.id,
      req.body
    );

    if (!hewan) {
      return res.status(404).json({
        success: false,
        message: 'Hewan tidak ditemukan'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Data hewan berhasil diperbarui',
      data: hewan
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE
const deleteHewan = async (req, res) => {
  try {
    const deleted = await hewanService.deleteHewan(
      req.params.id,
      req.user.id
    );

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Hewan tidak ditemukan'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Hewan berhasil dihapus'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createHewan,
  getAllHewan,
  getHewanById,
  updateHewan,
  deleteHewan
};