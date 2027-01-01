import Joi from "joi";

export const updateSchema = Joi.object({
    status:Joi.string()
    .valid("Pending","Rejected","Selected")
    .required()
    .messages({
        "any.only":"status must be Pending, Rejected, or Selected",
        "any.required":"status is required"
    })
})