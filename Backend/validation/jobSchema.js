import Joi from "joi";

export const addJobSchema = Joi.object({
    title:Joi.string().min(2).max(50).trim().required().messages({
        "any.required":"job title is required",
    }),
    company:Joi.string().min(2).max(100).trim().optional(),
    description:Joi.string().min(5).max(2000).trim().required().messages({
        "any.required":"job description is required"
    }),
    location:Joi.string().min(2).max(100).trim().required().messages({
        "any.required":"location is required"
    }),
    salary:Joi.string().min(2).max(60).trim().required().messages({
        "any.required":"salary is required"
    }),
    jobType:Joi.string()
        .valid("Full-Time","Part-Time","Internship","Remote","Contract")
        .required()
        .messages({
            "any.only":"jobType must be Full-Time, Part-Time, Internship, Remote, or Contract",
            "any.required":"jobType is required"
        }),
    experience:Joi.string().min(1).max(60).trim().required().messages({
        "any.required":"experience is required"
    }),
    skills:Joi.alternatives()
        .try(Joi.array().items(Joi.string().trim()), Joi.string().trim())
        .optional()
})