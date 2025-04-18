/**
 * Genererar och hanterar en enkel matematikbaserad CAPTCHA.
 *
 * @file captcha.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

/**
 * Skapar en enkel mattefråga för CAPTCHA.
 *
 * @returns {{ question: string, answer: string }} Fråga och rätt svar som sträng.
 */
const generateMathCaptcha = () => {
  const num1 = Math.floor(Math.random() * 10) + 1
  const num2 = Math.floor(Math.random() * 10) + 1

  const question = `${num1} + ${num2} = ?`
  const answer = (num1 + num2).toString()

  return { question, answer }
}

/**
 * Lägger till CAPTCHA-fråga till locals för rendering.
 *
 * @param {object} req - Express request objekt
 * @param {object} res - Express response objekt
 * @param {Function} next - Express next middleware funktion
 */
const setCaptchaQuestion = (req, res, next) => {
  // Genererar en ny CAPTCHA-fråga
  const { question, answer } = generateMathCaptcha()

  // Sparar frågan och svaret i session
  req.session = req.session || {}
  req.session.captchaAnswer = answer

  // Lägger till frågan i locals för rendering
  res.locals.captchaQuestion = question

  // FÖr testmiljö: Loggar svaret för att underlätta testning
  if (process.env.NODE_ENV === 'test') {
    console.log(`CAPTCHA Test: Fråga: "${question}", Svar: "${answer}"`)
  }

  next()
}

/**
 * Verifierar CAPTCHA-svar.
 *
 * @param {object} req - Express request objekt
 * @param {object} res - Express response objekt
 * @param {Function} next - Express next middleware funktion
 * @returns {void}
 */
const verifyCaptcha = (req, res, next) => {
  const { captcha } = req.body
  const expectedAnswer = req.session && req.session.captchaAnswer

  // I testmiljö: validerar med gör det testbart
  if (process.env.NODE_ENV === 'test' && captcha === 'test_captcha_answer') {
    // Tillåter ett speciellt test-svar för automatiserad testning
    return next()
  }

  if (!captcha || captcha !== expectedAnswer) {
    req.captchaError = 'CAPTCHA-verifiering misslyckades. Kontrollera ditt svar.'
  }

  // Rensar/nollställer svaret för att förhindra återanvändning
  if (req.session) {
    req.session.captchaAnswer = null
  }

  next()
}

// Exporterar funktionerna
module.exports = {
  setCaptchaQuestion,
  verifyCaptcha,
  generateMathCaptcha
}
