const nodemailer = require("nodemailer")
const requireEnv = require("../config/env")

module.exports = nodemailer.createTransport({
  host: "smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: requireEnv("MAIL_USER"),
    pass: requireEnv("MAIL_PASSWORD")
  }
});