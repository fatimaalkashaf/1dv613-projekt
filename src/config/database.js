/**
 * Ansluter till MongoDB-databasen med hjälp av Mongoose.
 *
 * @file database.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const mongoose = require('mongoose')

/**
 * Asynkron funktion som ansluter till MongoDB med URI från miljövariabel.
 * Loggar ett meddelande vid lyckad anslutning eller fel vid misslyckande.
 */
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB ansluten')
  } catch (error) {
    console.error('MongoDB anslutningsfel:', error)
  }
}

module.exports = connectDB // Exporterar funktionen så att den kan användas i andra filer
