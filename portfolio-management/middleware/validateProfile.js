const validateProfile = (req, res, next) => {
  const { name, email, professionalTitle, biography } = req.body;
  const errors = [];

  if (typeof name !== "string" || !name.trim()) {
    errors.push("name is required and must be a non-empty string");
  }
  if (typeof email !== "string" || !email.trim()) {
    errors.push("email is required and must be a non-empty string");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("email must be a valid email address");
  }
  if (typeof professionalTitle !== "string" || !professionalTitle.trim()) {
    errors.push("professionalTitle is required and must be a non-empty string");
  }
  if (typeof biography !== "string" || !biography.trim()) {
    errors.push("biography is required and must be a non-empty string");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid profile data",
      errors
    });
  }

  req.validatedProfile = {
    name: name.trim(),
    email: email.trim(),
    professionalTitle: professionalTitle.trim(),
    biography: biography.trim()
  };
  next();
};

module.exports = validateProfile;
