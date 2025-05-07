#!/bin/sh

# Installera connect-mongo om det inte redan finns
npm list connect-mongo || npm install connect-mongo

# Starta servern
node src/server.js
