/**
 * Lägger till hover-effekt på galleribilder. De förstoras och kommer ut från containern.
 *
 * @file hover-effect.js
 * @author Fatima Alkashaf <fa223ns@student.lnu.se>
 * @version 1.0.0
 */

'use strict'

document.addEventListener('DOMContentLoaded', function () {
  // Hämtar alla galleribilder
  const galleryImages = document.querySelectorAll('.gallery-image')

  galleryImages.forEach(image => {
    // Lägger till hover-klasser
    image.classList.add('transition-all', 'duration-300', 'ease-in-out')

    // Lägger till mouseover-händelse
    image.addEventListener('mouseover', function () {
      // Förstorar bilden och lägger till skugga
      image.classList.add('hover-active')
    })

    // Lägger till mouseout-händelse
    image.addEventListener('mouseout', function () {
      // Återställer bilden
      image.classList.remove('hover-active')
    })
  })
})
