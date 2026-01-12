import { config } from 'dotenv'
config() // this will inject env variables in the dotenv

const { PORT, NODE_ENV } = process.env

export const Config = {
    PORT,
    NODE_ENV,
}
