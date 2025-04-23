/**
 * Setup-fil för Jest-tester.
 * Konfigurerar miljövariabler, mockar externa moduler som nodemailer och tillhanahåller globala mockfunktioner för testning.
 *
 * @file setup.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

// Läser in miljövariabler fråm .env.test-filen (används specifikt för testmiljö)
require('dotenv').config({ path: '.env.test' })

// Förlänger standardtimeout för Jest-tester till 10 sekunder
jest.setTimeout(10000)

// Mock för nodemailer för att undvika att skicka riktiga e-postmeddelanden
jest.mock('nodemailer', () => ({
  createTransport: jest.fn().mockReturnValue({
    sendMail: jest.fn().mockResolvedValue({ messageId: 'test-id' })
  })
}))

/**
 * Global mockfunktion för att simulera ett Express.js response-objekt.
 *
 * @returns {object} - Mockat response-objekt med metoder: status, render, redirect.
 */
global.mockResponse = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.render = jest.fn().mockReturnValue(res)
  res.redirect = jest.fn().mockReturnValue(res)
  res.locals = {}
  return res
}

/**
 * Global mockfunktion för att simulera ett Express.js request-objekt.
 *
 * @param {object} overrides - Egna värden som ska skrivas över i request-objektet.
 * @returns {object} - Mockat request-objekt med standardfält samt eventuell override.
 */
global.mockRequest = (overrides = {}) => {
  return {
    body: {},
    query: {},
    params: {},
    session: { captchaAnswer: '9', captchaQuestion: '4 + 5 = ?' },
    ...overrides
  }
}

// Stänger av console-loggar under tesning om inte DEBUG är aktiverad
if (!process.env.DEBUG) {
  global.console = {
    ...console,
    log: jest.fn(),
    info: jest.fn(),
    warn: jest.fn()
  }
}

// Återställer alla mocks efter att alla tester har körts
afterAll(() => {
  jest.resetAllMocks()
})
