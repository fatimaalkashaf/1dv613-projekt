/**
 * Controller för galleri-sidan
 *
 * @file galleryController.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const fs = require('fs')
const path = require('path')

/**
 * Visar gallerisidan med före- och efterbilder.
 *
 * @param {object} req - Express request objekt
 * @param {object} res - Express response objekt
 */
const getGallery = async (req, res) => {
  try {
    const galleryPath = path.join(__dirname, '..', 'data', 'gallery.json')
    const galleryData = fs.readFileSync(galleryPath, 'utf8')
    const gallery = JSON.parse(galleryData)

    res.render('gallery', {
      title: 'Galleri - Ingelstad Bil- och Båtvårdcenter',
      activeNav: 'gallery',
      gallery
    })
  } catch (error) {
    console.error('Fel vid hämtning av galleribilder:', error)
    res.status(500).render('error', {
      title: 'Ett fel har inträffat',
      message: 'Kunde inte ladda galleri. Vänligen försök igen senare.'
    })
  }
}

module.exports = {
  getGallery
}
