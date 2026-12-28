const getProfile = (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Berhasil mengambil profil user',
    data: {
      id: req.user.id,
      nama: req.user.nama,
      email: req.user.email,
      role: req.user.role
    }
  });
};

module.exports = {
  getProfile
};