/**
 * Controller för tjänstesidor på Ingelstad Bil- och Båtvårdcenter.
 *
 * @file serviceController.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

const Service = require('../models/services.js')
const Offer = require('../models/offers.js')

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
        description: 'Profwaaionell handtvätt för alla typer av fordon.',
        url: '/tjanster/handtvatt',
        imageUrl: '/images/services/handwash.jpg',
        alt: 'Illustration av handvätt av bil med svamp och bilschampo'
      },
      {
        name: 'Rekonditioneringsprogram',
        description: 'Omfattande rekonditionering för att få ditt fordon att kännas som nytt.',
        url: '/tjanster/rekonditionering',
        imageUrl: '/images/services/reconditioning.jpg',
        alt: 'Illustration av polering av bil med poleringsmaskin'
      },
      {
        name: 'Tilläggstjänster',
        description: 'Kompletterande tjänster för att anpassa din fordonstvätt/rekonditionering.',
        url: '/tjanster/tillagg',
        imageUrl: '/images/services/addons.jpg',
        alt: 'Illustration av checklista, bilnyckel och rengöringsspray för tilläggstjänster'
      },
      {
        name: 'Erbjudanden',
        description: 'Ta del av våra tidsbegränsade specialerbjudanden och kampanjer.',
        url: '/tjanster/erbjudanden',
        imageUrl: '/images/services/offers.jpg',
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
    const services = await Service.find({ category: 'handwash' }).lean()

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
    const services = await Service.find({ category: 'reconditioning' }).lean()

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
    const services = await Service.find({ category: 'addon' }).lean()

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
    const offers = await Offer.find().lean()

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
