const Profile = require("../models/profileModel");

const getAllProfiles = (req, res) => {
  res.status(200).json({
    success: true,
    count: Profile.getAllProfiles().length,
    data: Profile.getAllProfiles()
  });
};

const getProfileById = (req, res) => {
  const profile = Profile.getProfileById(req.params.id);
  if (!profile) {
    return res.status(404).json({ success: false, message: "Profile not found" });
  }
  res.status(200).json({ success: true, data: profile });
};

const createProfile = (req, res) => {
  const profile = Profile.createProfile(req.validatedProfile);
  res.status(201).json({
    success: true,
    message: "Profile created successfully",
    data: profile
  });
};

const updateProfile = (req, res) => {
  const profile = Profile.updateProfile(req.params.id, req.validatedProfile);
  if (!profile) {
    return res.status(404).json({ success: false, message: "Profile not found" });
  }
  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: profile
  });
};

const deleteProfile = (req, res) => {
  const profile = Profile.deleteProfile(req.params.id);
  if (!profile) {
    return res.status(404).json({ success: false, message: "Profile not found" });
  }
  res.status(200).json({
    success: true,
    message: "Profile deleted successfully",
    data: profile
  });
};

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};
