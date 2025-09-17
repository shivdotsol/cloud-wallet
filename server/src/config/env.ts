import dotenv from "dotenv";
dotenv.config();

function getValue(variable: string) {
  const value = process.env[variable];
  if (!value) throw new Error(`${variable} variable not defined.`);
  return value;
}

export const ENV = {
  PORT: getValue("PORT"),
};
