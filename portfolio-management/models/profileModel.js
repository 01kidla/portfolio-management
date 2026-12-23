// In-memory data storage. Data resets when the server restarts.
let profiles = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex@example.com",
    professionalTitle: "Web Developer",
    biography: "A web developer interested in building useful applications."
  },
  {
    id: 2,
    name: "Sarah Lee",
    email: "sarah@example.com",
    professionalTitle: "UI/UX Designer",
    biography: "A designer focused on simple and user-friendly interfaces."
  }
];

let nextId = 3;

const getAllProfiles = () => profiles;

const getProfileById = (id) => profiles.find((profile) => profile.id === Number(id));

const createProfile = (profileData) => {
  const newProfile = { id: nextId++, ...profileData };
  profiles.push(newProfile);
  return newProfile;
};

const updateProfile = (id, profileData) => {
  const index = profiles.findIndex((profile) => profile.id === Number(id));
  if (index === -1) return null;

  profiles[index] = { id: Number(id), ...profileData };
  return profiles[index];
};

const deleteProfile = (id) => {
  const index = profiles.findIndex((profile) => profile.id === Number(id));
  if (index === -1) return null;

  return profiles.splice(index, 1)[0];
};

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};
