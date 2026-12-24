const { Pool } = require("pg")
const requireEnv = require("./env")

module.exports = new Pool ({
  user: requireEnv("DB_USER"),
  password: requireEnv("DB_PASSWORD"),
  host: "localhost",
  port: 5432,
  database: "foodfy"
})