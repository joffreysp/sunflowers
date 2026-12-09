import Lenis from 'lenis'

import Preloader from './scripts/preloader'
import Menu from './scripts/menu'
import Parallax from './scripts/parallax'
import Texts from './scripts/texts'

import Gallery from './scripts/gallery'
import Sketch from './scripts/sketch'

const lenis = new Lenis({
  autoRaf: true,
  syncTouch: false,
  duration: 1.2,
  wheelMultiplier: 1.4
})

window.lenis = lenis

document.fonts.ready.then(() => {
  new Preloader()
  new Menu()
  const parallax = document.querySelectorAll('.--parallax')
  parallax.forEach(item => {
    new Parallax(item)
  })

  const gallery = document.querySelector('.gallery')
  new Gallery(gallery)

  new Sketch()

  window.addEventListener('preloader_complete', () => {
    const texts = document.querySelectorAll('.--text')
    texts.forEach(item => {
      new Texts(item)
    })
  })
})
