/**
 * Definierar Mongoose-modellen för tjänster i ettt bilvårds- eller rekondsystem.
 *
 * @file services.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const mongoose = require('mongoose')

// Definerar schema för tjänster
const ServiceSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true, // Varje tjänst måste ha ett ID
    unique: true
  },
  title: {
    type: String,
    required: true // Tjänstens namn/titel
  },
  icon: {
    type: String,
    default: '🔹' // Ikon som representerar tjänsten
  },
  description: {
    type: String,
    required: true // Beskrivning av tjänsten
  },
  category: {
    type: String,
    enum: ['handwash', 'reconditioning', 'addon'], // Tillåtna kategorier
    required: true
  },
  prices: [{
    vehicle: String, // Typ av fordon
    price: String // Pris för just den fordonstypen
  }],
  included: [String], // Lista över vad som ingår i tjänsten
  recommentation: String, // Rekommendationer för när/till vem tjänsten passar
  tips: String, // Tips för kunden relaterade till tjänsten
  note: String // Övrig information eller fotnot
})

// Exporterar modellen för att kunna användas i andra delar av applikationen
module.exports = mongoose.model('Service', ServiceSchema)
