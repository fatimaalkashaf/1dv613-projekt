/**
 * Definierar huvudrutter för webbplatsen.
 *
 * @file index.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const express = require('express')
const router = express.Router()

// Importerar controllers för olika delar av webbplatsen
const contactController = require('../controllers/contactController.js')
const servicesController = require('../controllers/servicesController.js')
const galleryController = require('../controllers/galleryController.js')

// Importerar middleware för captcha-hantering
const { setCaptchaQuestion, verifyCaptcha } = require('../middleware/captcha.js')

/**
 * Startsida med kontaktformulär och captcha.fråga
 */
router.get('/', setCaptchaQuestion, (req, res) => {
  // Kontrollerar om success parameter finns
  const formSuccess = req.query.success === 'true'
    ? 'Tack för ditt meddelande! Vi återkommer så snart som möjligt.'
    : null

  res.render('index', {
    title: 'Ingelstad Bil- och Båtvårdcenter',
    activeNav: 'home',
    formSuccess
  })
})

// Översiktssida för alla tjänstekategorier
router.get('/tjanster', servicesController.getServicesOverview)

// Undersidor
router.get('/tjanster/handtvatt', servicesController.getHandwashServices)
router.get('/tjanster/rekonditionering', servicesController.getReconditioningServices)
router.get('/tjanster/tillagg', servicesController.getAddonServices)
router.get('/tjanster/erbjudanden', servicesController.getOffers)

// Galleri.sida
router.get('/galleri', galleryController.getGallery)

// GDPR-sida
router.get('/gdpr', (req, res) => {
  res.render('gdpr', {
    title: 'Integritetspolicy - Ingelstad Bil- och Båtvårdcenter',
    activeNav: ''
  })
})

// POST-rutt för att hantera kontaktformuläret
router.post('/kontakt', verifyCaptcha, contactController.processContactForm)

module.exports = router
