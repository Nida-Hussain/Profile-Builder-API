const Joi = require("joi");

const profileSchema = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  age: Joi.number().min(10).required()
});

module.exports = profileSchema;
