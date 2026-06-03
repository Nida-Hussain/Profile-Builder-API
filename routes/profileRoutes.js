const express = require("express");
const router = express.Router();
const profiles = require("../profiles");
const profileSchema = require("../validation/profileValidation");

/* CREATE PROFILE */
router.post("/", (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).send("Body is missing");
  }

  const { error } = profileSchema.validate(req.body);
  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  profiles.push({
    name: req.body.name,
    email: req.body.email,
    age: req.body.age
  });

  res.send("Profile created");
});


/* VIEW ALL PROFILES */
router.get("/", (req, res) => {
  res.send(profiles);
});

/* UPDATE PROFILE */
router.put("/:email", (req, res) => {
  const email = req.params.email;

  const profile = profiles.find(
    p => p && p.email === email
  );

  if (!profile) {
    return res.status(404).send("Profile not found");
  }

  const { error } = profileSchema.validate(req.body);
  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  profile.name = req.body.name;
  profile.age = req.body.age;

  res.send("Profile updated");
});



/* DELETE */
router.delete("/:email", (req, res) => {
  const email = req.params.email;

  const index = profiles.findIndex(item => item && item.email === email);

  if (index === -1) {
    return res.status(404).send("Profile not found");
  }

  profiles.splice(index, 1);
  res.send("Profile deleted");
});

module.exports = router;
