/**
 * Startpunkt för servern.
 * Läser in miljövariabler, importerar Express-appen och startar servern.
 *
 * @file server.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

// Läser in miljövariabler från .env
require('dotenv').config()

// Importerar Express-applikationen
const app = require('./app.js')

// Anger port från .env eller använder 3003 som standard
const PORT = process.env.PORT || 3003

// Startar servern
app.listen(PORT, () => {
  console.log(`Server startad på http://localhost:${PORT}`)
  console.log('Tryck Ctrl+C för att avsluta')
})
