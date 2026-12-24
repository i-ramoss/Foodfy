const session = require("express-session")
const pgSession = require("connect-pg-simple")(session)
const db = require("./db")
const requireEnv = require("./env")

module.exports = session({
  store: new pgSession({
    pool: db
  }),

  secret: requireEnv("SESSION_SECRET"),

  resave: false,

  saveUninitialized: false,

  cookie: {
    maxAge: 30 * 24 * 60 * 60 * 1000 
  }
})