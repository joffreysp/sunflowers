import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'

import gsap from 'gsap'

import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default class Sketch {
  constructor() {
    this.canvas = document.querySelector('.model canvas')

    this.start()
  }

  start() {
    this.setup()
  }

  setup() {
    this.scene = new THREE.Scene()

    this.addCamera()

    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true })

    this.addLights()
    // this.addCube()
    this.addModel()

    this.resize()
    this.render()

    window.addEventListener('resize', () => this.resize())
  }

  setupTween() {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: this.canvas,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        // markers: true
      }
    })

    tl.to(this.camera.position, {
      y: 0.1,
      duration: 1,
      ease: 'power2.inOut',
    }, 0)

    tl.to(this.stem.rotation, {
      y: Math.PI / 4, // 45° de rotation sur l'axe Y (1/8 de tour)
      duration: 1,
      ease: 'power2.inOut',
    }, 0)
  }

  addCamera() {
    this.camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 100)
    this.camera.position.z = 1
    this.camera.zoom = 1.8525
  }

  addLights() {
    this.light = new THREE.AmbientLight(0xffffff, 2)
    this.scene.add(this.light)
  }

  addCube() {
    this.cube = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ color: 0xFF0000 })
    )
    this.scene.add(this.cube)

    this.setupTween()
  }

  addModel() {
    new GLTFLoader().load('/src/assets/model.glb', (gltf) => {
      this.model = gltf.scene
      this.scene.add(this.model)

      this.model.rotation.set(0, -1.15, -0.08)
      this.model.scale.setScalar(3)
      this.model.position.set(0.5, -0.07, 0)

      // Animation glb
      this.mixer = new THREE.AnimationMixer(this.model)
      gltf.animations.forEach(clip => this.mixer.clipAction(clip).play())

      // Utilise le pivot de la tige pour animer la rotation
      this.stem = this.model.getObjectByName('stem_pivot')
      this.setupTween()
    })
  }

  resize() {
    const w = this.canvas.clientWidth
    const h = this.canvas.clientHeight
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  render() {
    this.update()
    this.renderer.render(this.scene, this.camera)
    requestAnimationFrame(() => this.render())
  }

  update() {
    if (!this.model) return
    this.mixer.setTime(performance.now() / 1000)
  }
}
