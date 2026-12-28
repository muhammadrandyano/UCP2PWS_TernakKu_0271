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