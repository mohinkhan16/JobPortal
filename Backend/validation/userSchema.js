import Joi from "joi"

export const registerSchema=Joi.object({
    name:Joi.string().min(2).max(50).trim().required().messages({
        "string.base":"name must be in string",
        "string.min":"name must be at least 2 letters",
        "any.required":"name is required"
    }),
    email:Joi.string().email().trim().required().messages({
        "string.base":"enter a valid email",
        "any.required":"email is required"
    }),
    password:Joi.string().min(6).max(50).trim().required().messages({
        "string.min":"password must be at least 6 letters",
        "any.required":"password is required"
    }),
    phone:Joi.string().min(10).max(12)
.required().messages({
    "string.base":"enter a valid phone number",
    "any.required":"phone number is required"
}),

    role:Joi.string().valid("candidate","recruiter").default("candidate").messages({
        "any.only":"only candidate or recruiter can register"
    }),
    companyName:Joi.string().trim().optional().allow("")

})