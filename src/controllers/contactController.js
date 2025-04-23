/**
 * Controller för att hantera kontaktformulär.
 *
 * @file contactController.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use stict'

const nodemailer = require('nodemailer')
const validateForm = require('../utils/validateForm.js')

/**
 * Hanterar POST-förfrågningar från kontaktformuläret.
 * Validerar formulärdata, hanterar captcha, GDPR-godkännande och skickar e-post.
 *
 * @param {object} req - Express request objekt
 * @param {object} res - Express response objekt
 * @returns {void}
 */
const processContactForm = async (req, res) => {
  try {
    // Extraherar fält från formuläret
    const { name, email, subject, message, gdprConsent } = req.body

    // Validerar formuläret
    const formData = { name, email, subject, message, gdprConsent }
    const validationErrors = validateForm.validateContactForm(formData)

    // Kontrollerar om captcha gav ett fel
    if (req.captchaError) {
      validationErrors.push(req.captchaError)
    }

    // Om valideringsfel finns, svarar formuläret med felmeddelanden
    if (validationErrors.length > 0) {
      return res.status(400).render('index', {
        title: 'Ingelstad Bil- och Båtvårdcenter',
        activeNav: 'home',
        formErrors: validationErrors,
        formData: req.body,
        captchaQuestion: req.session.captchaQuestion // Säkerställer att captcha-frågan behålls
      })
    }

    // Skapar transport för noemailer
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    })

    // E-postinnehåll
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `Kontaktformulär: ${subject}`,
      text: `
            Nytt meddelande från kontaktformuläret

            Namn: ${name},
            E-post: ${email},
            Ämne: ${subject}

            Meddelande:
            ${message}
          `,
      html: `
          <h2>Nytt meddelande från kontaktformuläret</h2>
          <p><strong>Namn:</strong> ${name}</p>
          <p><strong>E-post:</strong> ${email}</p>
          <p><strong>Ämne:</strong> ${subject}</p>
          <h3>Meddelande:</h3>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `
    }

    // Skickar e-post
    await transporter.sendMail(mailOptions)

    // Visar tack-meddelande vid lyckad hantering
    return res.redirect('/?success=true#kontakt')
  } catch (error) {
    console.error('Fel vid hantering av kontaktformulär:', error)

    // Specifik felhantering för e-postproblem
    if (error.code === 'EAUTH') {
      return res.status(500).render('index', {
        title: 'Ingelstad Bil- och Båtvårdcenter',
        activeNav: 'home',
        formErrors: ['E-postservern kunde inte autentisera sig. Vänligen kontakta support.'],
        formData: req.body,
        captchaQuestion: req.session.captchaQuestion
      })
    }

    // Generel felhantering
    return res.status(500).render('index', {
      title: 'Ingelstad Bil- och Båtvårdcenter',
      activeNav: 'home',
      formErrors: ['Ett tekniskt fel inträffade. Vänligen försök igen senare.'],
      formData: req.body,
      captchaQuestion: req.session.captchaQuestion
    })
  }
}

module.exports = {
  processContactForm
}
