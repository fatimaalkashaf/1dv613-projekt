/**
 * Controller för tjänstesidor på Ingelstad Bil- och Båtvårdcenter.
 *
 * @file serviceController.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const fs = require('fs')
const path = require('path')
const Service = require('../models/services.js')
const Offer = require('../models/offers.js')

/**
 * Laddar tjänster från JSON-fil baserat på kategori.
 *
 * @param {string} category - Tjänstekategori att ladda
 * @returns {Array} - Array med tjänster
 */
const loadServicesFromJson = (category) => {
  try {
    let filename = ''

    // Väljer korrekt filnamn baserat på kategori
    switch (category) {
      case 'handwash':
        filename = 'handwashServices.json'
        break
      case 'reconditioning':
        filename = 'reconditioningServices.json'
        break
      case 'addon':
        filename = 'addonServices.json'
        break
      default:
        return []
    }

    const jsonPath = path.join(__dirname, '..', 'data', filename)
    const jsonData = fs.readFileSync(jsonPath, 'utf8')
    return JSON.parse(jsonData)
  } catch (error) {
    console.error(`Fel vid läsning av ${category} JSON-fil:`, error)
    return [] // Returnerar tom array om något går fel
  }
}

/**
 * Laddar erbjudanden från JSON-fil.
 *
 * @returns {Array} - Array med erbjudanden
 */
const loadOffersFromJson = () => {
  try {
    const jsonPath = path.join(__dirname, '..', 'data', 'offers.json')

    // Kontrollerar om filen finns innan försök att läsa
    if (fs.existsSync(jsonPath)) {
      const jsonData = fs.readFileSync(jsonPath, 'utf8')
      return JSON.parse(jsonData)
    }
    return [] // Returnerar en tom array om filen inte finns
  } catch (error) {
    console.error('Fel vid läsning av offers.json:', error)
    return [] // Returnerar tom array om något går fel
  }
}

/**
 * Renderar översiktssidan för alla tjänstekategorier.
 *
 * @param {object} req - Express request objekt
 * @param {object} res - Express response objekt
 */
const getServicesOverview = async (req, res) => {
  try {
    // Skapar array med tjänstekategorier
    const serviceCategories = [
      {
        name: 'Handtvättsprogram',
        description: 'Professionell handtvätt för alla typer av fordon.',
        url: '/tjanster/handtvatt',
        imageUrl: '/images/services/handwash.webp',
        alt: 'Illustration av handvätt av bil med svamp och bilschampo'
      },
      {
        name: 'Rekonditioneringsprogram',
        description: 'Omfattande rekonditionering för att få ditt fordon att kännas som nytt.',
        url: '/tjanster/rekonditionering',
        imageUrl: '/images/services/reconditioning.webp',
        alt: 'Illustration av polering av bil med poleringsmaskin'
      },
      {
        name: 'Tilläggstjänster',
        description: 'Kompletterande tjänster för att anpassa din fordonstvätt/rekonditionering.',
        url: '/tjanster/tillagg',
        imageUrl: '/images/services/addons.webp',
        alt: 'Illustration av checklista, bilnyckel och rengöringsspray för tilläggstjänster'
      },
      {
        name: 'Erbjudanden',
        description: 'Ta del av våra tidsbegränsade specialerbjudanden och kampanjer.',
        url: '/tjanster/erbjudanden',
        imageUrl: '/images/services/offers.webp',
        alt: 'Illustration av etikett med -10%, megafon och present för erbjudanden'
      }
    ]

    // Renderar översiktssidan
    res.render('services', {
      title: 'Våra Tjänster - Ingelstad Bil- och Båtvårdscenter',
      activeNav: 'services',
      serviceCategories,
      paymentInfo: {
        methods: ['Swish', 'Bankkort', 'Kontant'],
        text: 'Vi accepterar betalning via Swish, kort och kontant.'
      }
    })
  } catch (error) {
    console.error('Fel vid hämtning av tjänster:', error)
    res.status(500).render('error', {
      title: 'Ett fel har inträffat',
      message: 'Kunde inte ladda tjänster. Vänligen försök igen senare.'
    })
  }
}

/**
 * Hämtar och visar handtvättstjänster.
 *
 * @param {object} req - Express request objekt
 * @param {object} res - Express response objekt
 */
const getHandwashServices = async (req, res) => {
  try {
    // Försöker först att hämta från databasen
    let services = []
    try {
      services = await Service.find({ category: 'handwash' }).lean()
    } catch (dbError) {
      console.warn('Databasfel, använder lokal JSON istället:', dbError.message)
    }

    // Använder JSON-filen istället, om inga tjänster i databasen
    if (!services || services.length === 0) {
      services = loadServicesFromJson('handwash')
    }

    res.render('handwash', {
      title: 'Handtvättsprogram - Ingelstad Bil- och Båtvårdcenter',
      activeNav: 'services',
      activeSubNav: 'handwash',
      services
    })
  } catch (error) {
    console.error('Fel vid hämtning av handtvättstjänster:', error)
    res.status(500).render('error', {
      title: 'Ett fel har inträffat',
      message: 'Kunde inte ladda tjänster. Vänligen försök igen senare.'
    })
  }
}

/**
 * Hämtar och visar rekonditioneringstjänster.
 *
 * @param {object} req - Express request objekt
 * @param {object} res - Express response objekt
 */
const getReconditioningServices = async (req, res) => {
  try {
    // Försöker först att hämta från databasen
    let services = []
    try {
      services = await Service.find({ category: 'reconditioning' }).lean()
    } catch (dbError) {
      console.warn('Databasfel, använder lokal JSON istället:', dbError.message)
    }

    // Använder JSON-filen istället, om inga tjänster i databasen
    if (!services || services.length === 0) {
      services = loadServicesFromJson('reconditioning')
    }

    res.render('reconditioning', {
      title: 'Rekonditioneringsprogram - Ingelstad Bil- och Båtvårdcenter',
      activeNav: 'services',
      activeSubNav: 'reconditioning',
      services
    })
  } catch (error) {
    console.error('Fel vid hämtning av rekonditioneringstjänster:', error)
    res.status(500).render('error', {
      title: 'Ett fel har inträffat',
      message: 'Kunde inte ladda tjänster. Vänligen försök igen senare.'
    })
  }
}

/**
 * Hämtar och visar tilläggstjänster.
 *
 * @param {object} req - Express request objekt
 * @param {object} res - Express response objekt
 */
const getAddonServices = async (req, res) => {
  try {
    // Försöker först att hämta från databasen
    let services = []
    try {
      services = await Service.find({ category: 'addon' }).lean()
    } catch (dbError) {
      console.warn('Databasfel, använder lokal JSON istället:', dbError.message)
    }

    // Använder JSON-filen istället, om inga tjänster i databasen
    if (!services || services.length === 0) {
      services = loadServicesFromJson('addon')
    }

    res.render('addons', {
      title: 'Tilläggstjänster - Ingelstad Bil- och Båtvårdcenter',
      activeNav: 'services',
      activeSubNav: 'addons',
      services
    })
  } catch (error) {
    console.error('Fel vid hämtning av tilläggstjänster:', error)
    res.status(500).render('error', {
      title: 'Ett fel har inträffat',
      message: 'Kunde inte ladda tjänster. Vänligen försök igen senare.'
    })
  }
}

/**
 * Hämtar och visar aktuella erbjudanden och kampanjer.
 *
 * @param {object} req - Express request objekt
 * @param {object} res - Express response objekt
 */
const getOffers = async (req, res) => {
  try {
    // Försöker först att hämta från databasen
    let offers = []
    try {
      offers = await Offer.find().lean()
    } catch (dbError) {
      console.warn('Databasfel, använder lokal JSON istället:', dbError.message)
    }

    // Använder JSON-filen istället, om inga erbjudanden i databasen
    if (!offers || offers.length === 0) {
      offers = loadOffersFromJson()
    }

    res.render('offers', {
      title: 'Erbjudanden - Ingelstad Bil- och Båtvårdcenter',
      activeNav: 'services',
      activeSubNav: 'offers',
      offers
    })
  } catch (error) {
    console.error('Fel vid hämtning av erbjudanden:', error)
    res.status(500).render('error', {
      title: 'Ett fel har inträffat',
      message: 'Kunde inte ladda erbjudanden. Vänligen försök igen senare.'
    })
  }
}

// Exporterar alla funktioner
module.exports = {
  getServicesOverview,
  getHandwashServices,
  getReconditioningServices,
  getAddonServices,
  getOffers
}
