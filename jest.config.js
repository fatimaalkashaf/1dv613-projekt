/**
 * Jest konfigurationsfil för projektet.
 *
 * @file jest.config.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

module.exports = {
  // Testmiljö - Node.js för backend-tester
  testEnvironment: 'node',

  // Samlar täckningsdata
  collectCoverage: true,

  // Var täckningsrapporter ska sparas
  coverageDirectory: 'coverage',

  // Filer som ska inkluderas i täckningsrapporten
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/server.js',
    '!src/scripts/**/*.js',
    '!**/node_modules'
  ],

  // Mönster för att hitta testfilerna
  testMatch: [
    '**/tests/**/*.test.js'
  ],

  // Setup-filer som körs före tester
  setupFilesAfterEnv: [
    '<rootDir>/tests/setup.js'
  ],

  // Täckningskrav som varnar om de inte uppfylls
  coverageThreshold: {
    global: {
      branches: 50,
      functions: 40,
      lines: 50,
      statements: 50
    }
  },

  // Tidsgräns för tester (10 serkunder)
  testTimeout: 10000,

  // Visar testdetaljer i konsolen
  verbose: true,

  // Ignorerar vissa mönster i testningen
  testPathIgnorePatterns: [
    '/node_modules/',
    '/dist/'
  ],

  // Cache testresultat för snabbare exekvering
  // Kör alltid alla tester från grunden
  cache: true
}
