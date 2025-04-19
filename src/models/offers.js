/**
 * Mongoose-schema för specialerbjudanden ("offer").
 * Representerar erbjudanden med namn, beskrivning, giltighetstid och status.
 *
 * @file offers.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const mongoose = require('mongoose')

/**
 * Ett Mongoose-schema för att beskriva strukturen på ett erbjudande i databasen.
 */
const OfferSchema = new mongoose.Schema({
  // Unikt ID för erbjudandet
  id: {
    type: String,
    required: true,
    unique: true
  },
  // Titel på erbjudandet
  title: {
    type: String,
    required: true
  },
  // Beskrivning av erbjudandet
  description: {
    type: String,
    required: true
  },
  // Datum då erbjudandet börjar gälla
  startDate: {
    type: Date,
    required: true
  },
  // Datum då erbjudandet slutar gälla
  endDate: {
    type: Date,
    required: true
  },
  // Anger om erbjudandet är aktivt eller inte.
  active: {
    type: Boolean,
    default: true
  }
})

// Exporterar modellen för att kunna användas i andra delar av applikationen
module.exports = mongoose.model('Offer', OfferSchema)
