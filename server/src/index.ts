import express from "express";
import { ENV } from "./config/env.js";

const app = express();

app.get("/", (req, res) => {
  res.json({ message: "hello" });
});

app.listen(ENV.PORT, () => console.log(`listening on PORT: ${ENV.PORT}`));
