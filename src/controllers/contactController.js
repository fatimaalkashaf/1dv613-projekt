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
    const validationErrors = validateForm.validateContactForm(req.body)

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
        formData: req.body
      })
    }

    // Kontrollerar GDPR-godkännande
    if (!gdprConsent) {
      return res.status(400).render('inde', {
        title: 'Ingelstad Bil- och Båtvårdcenter',
        activeNav: 'home',
        formErrors: ['Du måste godkänna vår integritetspolicy.'],
        formData: req.body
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
      to: process.env.EMAIL.TO,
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
    return res.render('index', {
      title: 'Ingelstad Bil- och Båtvårdcenter',
      activeNav: 'home',
      formSuccess: 'Tack för ditt meddelande! Vi återkommer så snart som möjligt.'
    })
  } catch (error) {
    console.error('Fel vid hantering av kontaktformulär:', error)
    return res.status(500).render('index', {
      title: 'Ingelstad Bil- och Båtvårdcenter',
      activeNav: 'home',
      formErrors: ['Ett tekniskt fel inträffade. Vänligen försök igen senare.'],
      formData: req.body
    })
  }
}

module.exports = {
  processContactForm
}
