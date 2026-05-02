const Joi = require("joi");

exports.createProductSchema = Joi.object({
//   name: Joi.string().min(2).max(100).required(),
name: Joi.string().min(2).required()
  .messages({
    "string.empty": "Name required",
    "string.min": "Minimum 2 characters"
  }),
  price: Joi.number().min(0).required()
});

exports.updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(100),
  price: Joi.number().min(0)
});