const mongoose = require("mongoose")
const Joi = require("joi");


let userSchema = new mongoose.Schema({
    name: String,
    img: String,
    score: { type: Number, default: 0 }
})
userSchema.index({ score: -1 });
exports.userModel = mongoose.model("users", userSchema)


exports.validateUser = (_reqBody) => {
    let joiSchema = Joi.object({
        name: Joi.string().min(2).max(99).required(),
        img: Joi.string().min(2).max(99).required(),
        score: Joi.number().min(0).default(0)
    })
    return joiSchema.validate(_reqBody)
}

