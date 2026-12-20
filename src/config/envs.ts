import 'dotenv/config';
//import * as joi from 'joi';
import Joi from 'joi';

interface EnvVars {
  PORT: number;
  DATABASE_URL: string;
}

const envsSchema = Joi.object({
  PORT: Joi.number().required(),
  DATABASE_URL: Joi.string().required()
})
.unknown(true);

const { error, value } = envsSchema.validate(process.env);


if ( error ) {
  throw new Error(`Config validation error: ${ error.message }`);
}

const envVars:EnvVars = value;


export const envs = {
  port: envVars.PORT,
  DATABASE_URL: envVars.DATABASE_URL
}