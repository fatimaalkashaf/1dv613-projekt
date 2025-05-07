/**
 * Konfigurerar Express-applikationen med säkerhet, sessionshantering,
 * rate limiting, vyhantering och routing.
 *
 * @file app.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const express = require('express')
const path = require('path')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const session = require('express-session')
const connectDB = require('./config/database.js')

// Skapar Express-appen
const app = express()

// Ansluter till MongoDB
connectDB()

// Säkerhetsmiddleware från Helmet med Content Security Policy (CSP)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self"],
      scriptSrc: ["'self'", "'unsafe-inline'", 'cdnjs.cloudflare.com'],
      styleSrc: ["'self'", "'unsafe-inline'", 'cdnjs.cloudflare.com'],
      imgSrc: ["'self'", 'data:', 'maps.googleapis.com', '*.googleapis.com', '*gstatic.com'],
      connectSrc: ["'self'"],
      fontSrc: ["'self'", 'cdnjs.cloudflare.com'],
      frameSrc: ["'self'", 'maps.googleapis.com', '*.google.com'],
      objectSrc: ["'none"]
    }
  },
  hidePoweredBy: true,
  xssFilter: true
}))

// Session-middleware för att spara CAPTCHA-svar
app.use(session({
  secret: process.env.SESSION_SECRET || 'captcha-secret',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Satt till false för att fungera även på produktionsservern.
}))

// Rate limiting för att skydda mot överbelastning
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minuter
  max: 500, // Begränsar varje IP till 500 förfrågningar per fönster
  standardHeaders: true, // Returnerar info om rate limit i headers
  legacyHeaders: false
})
app.use(limiter)

// Middleware för att hantera formulärdata och JSON
app.use(express.urlencoded({ extended: false }))
app.use(express.json())

// Statisk mapp för t.ex CSS, bilder osv.
app.use(express.static(path.join(__dirname, '..', 'public')))

// Middleware för att sätta default för activeNav
app.use((req, res, next) => {
  res.locals.activeNav = '' // Default-värde
  next()
})

// Konfigurerar view motorn
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// Routing
const indexRoutes = require('./routes/index.js')
app.use('/', indexRoutes)

// 404-felsida
app.use((req, res, next) => {
  res.status(404).render('404', {
    title: '404 - Sidan hittades inte',
    message: 'Sidan du söker finns inte.'
  })
})

// Felhanterare för serverfel
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).render('error', {
    title: 'Ett fel har inträffat',
    message: 'Ett serverfel har inträffat. Vänligen försök igen senare.'
  })
})

// Exporterar appen för att kunna användas i server.js
module.exports = app
