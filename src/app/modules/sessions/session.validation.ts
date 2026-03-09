import z from "zod";
import { SessionStatus } from "../../../../generated/prisma";


//add session validation
const addSessionZodSchema = z.object({
    learnerSkill: z.uuid({
        error: "Skill ID is required",
    }),
    hours: z.iso.time({
        error: "Hours must be a valid datetime",
    }),
    scheduledAt: z.iso.date({
        error: "Scheduled At must be a valid datetime",
    }),
});

//add teacher to session validation
const addTeacherToSessionZodSchema = z.object({
    teacherId: z.uuid({
        error: "Teacher ID is required",
    }),
    teacherSkillId: z.uuid({
        error: "Teacher Skill ID is required",
    }),
});

// session status update validation
const updateSessionStatusZodSchema = z.object({
    status: z.enum(
        Object.values(SessionStatus),
        "Status must be one of the following: " + Object.values(SessionStatus).join(", ")
    )
});

export const SessionValidation = {
    addSessionZodSchema,
    addTeacherToSessionZodSchema,
    updateSessionStatusZodSchema
}