/**
 * Definierar Mongoose-modellen för ett galleriobjekt som visar före- och efterbilder kopplade till en tjänst.
 *
 * @file gallery.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const mongoose = require('mongoose')

// Definierar schema för galleribilder
const GalleryItemSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true, // Varje galleripost måste ha ett unikt ID
    unique: true
  },
  title: {
    type: String,
    required: true // Titel för bilden eller tjänsten
  },
  description: {
    type: String,
    required: true // Beskrivning av arbetet eller resultatet
  },
  beforeImage: {
    type: String,
    required: true // URL eller sökväg till "före"-bild
  },
  afterImage: {
    type: String,
    required: true // URL eller sökväg till "efter"- bild
  },
  serviceType: {
    type: String,
    required: true // Typ av tjänst som bilden refererar till
  }
})

// Exporterar modellen för att kunna användas i andra delar av applikationen
module.exports = mongoose.model('GalleryItem', GalleryItemSchema)
