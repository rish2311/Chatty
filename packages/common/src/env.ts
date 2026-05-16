import type { ZodObject, ZodRawShape } from "zod";

interface EnvOptions {
    source?: NodeJS.ProcessEnv;
    serviceName?: string;
}

type SchemaOutput<TSchema extends ZodRawShape> = ZodObject<TSchema>["output"];

export const createEnv = <TSchema extends ZodRawShape>(
    schema: ZodObject<TSchema>,
    options: EnvOptions = {},
): SchemaOutput<TSchema> => {
    const { source = process.env, serviceName = "service" } = options;

    const parsed = schema.safeParse(source);

    if(!parsed.success) {
        const formattedErros = parsed.error.format();
        throw new Error(
            `[${serviceName}] Environment validation failed: ${JSON.stringify(formattedErros)}`,
        )
    }

    return parsed.data;
};

export type EnvSchema<TShape extends ZodRawShape> = ZodObject<TShape>;