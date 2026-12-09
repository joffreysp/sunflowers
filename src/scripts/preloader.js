import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DefaultLoadingManager } from 'three'

gsap.registerPlugin(CustomEase, ScrollTrigger)

export default class Preloader {
  constructor() {
    this.element = document.querySelector('.preloader')
    this.track = this.element.querySelector('.preloader__track')
    this.count = this.element.querySelector('.preloader__count')
    this.images = [...this.track.children]

    this.start()
  }

  start() {
    ScrollTrigger.clearScrollMemory('manual')
    window.lenis.stop()

    // On attend que le modèle 3D soit chargé, sinon il fait saccader l'animation
    DefaultLoadingManager.onLoad = () => this.setupTimeline()
  }

  setupTimeline() {
    const last = this.images.at(-1)
    const hero = document.querySelector('.hero img').getBoundingClientRect()

    gsap.set(last, { scale: 1.5, clipPath: 'inset(16.667%)' })

    const tl = gsap.timeline()
    tl.to(this.count, {
      innerText: 100,
      snap: 'innerText',
      duration: 2,
      ease: 'steps(6)'
    }, 0)
    tl.to(this.track, {
      y: -last.offsetTop,
      duration: 1.6,
      ease: CustomEase.create('scroll', '.8, 0, .1, 1')
    }, 0)
    tl.to(last, {
      scale: Math.max(hero.width / last.offsetWidth, hero.height / last.offsetHeight),
      y: hero.top + hero.height / 2 - window.innerHeight / 2,
      clipPath: 'inset(0%)',
      duration: 1.6,
      ease: CustomEase.create('grow', '.72, 0, .11, 1')
    }, '>-0.1')
    tl.to(this.element, {
      autoAlpha: 0,
      duration: 0.3,
      onComplete: () => {
        window.lenis.start()
        window.dispatchEvent(new CustomEvent('preloader_complete'))
      }
    })
  }
}
