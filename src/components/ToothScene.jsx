import { useEffect, useRef } from 'react'

export default function ToothScene() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    let disposed = false
    let frame = 0
    let renderer
    let scene
    let resizeObserver
    let pointerHandler
    let visibilityHandler
    let sideHandler
    let idleHandle
    let idleCallback = false

    const start = async () => {
      try {
        const THREE = await import('three')
        if (disposed || !canvasRef.current) return

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const pointer = { x: 0, y: 0 }
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        renderer.setClearColor(0x000000, 0)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.12

        scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 40)
        camera.position.set(0, 0, 7.4)
        scene.add(new THREE.AmbientLight(0xffffff, 1.25))
        const keyLight = new THREE.DirectionalLight(0xffffff, 3.1)
        keyLight.position.set(-3, 4, 6)
        scene.add(keyLight)
        const coolLight = new THREE.PointLight(0x318fa3, 20, 20)
        coolLight.position.set(3, 0, 4)
        scene.add(coolLight)
        const rimLight = new THREE.PointLight(0x7cb7c1, 14, 18)
        rimLight.position.set(-4, -2, -3)
        scene.add(rimLight)

        const enamel = new THREE.MeshPhysicalMaterial({ color: 0xe2eff1, roughness: 0.2, metalness: 0.015, clearcoat: 1, clearcoatRoughness: 0.12 })
        const crownGeometry = new THREE.SphereGeometry(1, 72, 56)
        const vertices = crownGeometry.attributes.position
        for (let i = 0; i < vertices.count; i += 1) {
          const x = vertices.getX(i)
          const y = vertices.getY(i)
          const z = vertices.getZ(i)
          const angle = Math.atan2(z, x)
          const crown = Math.max(0, y)
          const lobes = 0.13 * (0.5 + 0.5 * Math.cos(angle * 2)) * crown * crown
          const waist = y < 0 ? 1 + y * 0.2 : 1
          vertices.setXYZ(i, x * 1.12 * waist, y * 0.98 + lobes, z * waist)
        }
        crownGeometry.computeVertexNormals()

        const tooth = new THREE.Group()
        tooth.add(new THREE.Mesh(crownGeometry, enamel))
        ;[-0.39, 0.39].forEach((x, index) => {
          const root = new THREE.Mesh(new THREE.ConeGeometry(0.29, 1.18, 36), enamel)
          root.position.set(x, -1.25, 0)
          root.rotation.z = Math.PI + (index ? 0.08 : -0.08)
          tooth.add(root)
        })

        const rings = new THREE.Group()
        const ringMaterial = new THREE.MeshStandardMaterial({ color: 0x165b6d, metalness: 0.52, roughness: 0.32 })
        const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.024, 12, 128), ringMaterial)
        const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.018, 12, 128), new THREE.MeshStandardMaterial({ color: 0x286f7e, metalness: 0.48, roughness: 0.36 }))
        ringA.rotation.set(1.15, 0.2, -0.28)
        ringB.rotation.set(0.4, 0.15, 0.88)
        rings.add(ringA, ringB)
        tooth.add(rings)
        scene.add(tooth)

        const renderFrame = () => {
          const { width, height } = canvas.getBoundingClientRect()
          if (!width || !height) return
          renderer.setSize(width, height, false)
          camera.aspect = width / height
          camera.updateProjectionMatrix()
          renderer.render(scene, camera)
        }
        resizeObserver = new ResizeObserver(renderFrame)
        resizeObserver.observe(canvas)
        renderFrame()

        if (reducedMotion) return

        pointerHandler = (event) => {
          pointer.x = (event.clientX / window.innerWidth - 0.5) * 2
          pointer.y = (event.clientY / window.innerHeight - 0.5) * 2
        }
        window.addEventListener('pointermove', pointerHandler, { passive: true })

        const sections = Array.from(document.querySelectorAll('main section[data-side]'))
        let side = 'center'
        const updateSide = () => {
          const viewportMiddle = window.innerHeight / 2
          for (const section of sections) {
            const bounds = section.getBoundingClientRect()
            if (bounds.top <= viewportMiddle && bounds.bottom > viewportMiddle) side = section.dataset.side
          }
        }
        sideHandler = updateSide
        updateSide()
        window.addEventListener('scroll', updateSide, { passive: true })
        window.addEventListener('resize', updateSide, { passive: true })
        const clock = new THREE.Clock()
        const animate = () => {
          if (disposed || document.hidden) return
          frame = requestAnimationFrame(animate)
          const delta = clock.getDelta()
          const time = clock.elapsedTime
          const scrollProgress = Math.min(window.scrollY / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1), 1)
          const mobile = window.innerWidth < 700
          const targetX = mobile ? 0 : side === 'left' ? 2.1 : side === 'right' ? -2.1 : side === 'form-left' ? -1.75 : 0
          const targetY = mobile ? 1.25 : 0
          const damping = 1 - Math.exp(-Math.min(delta, 0.05) * 3.5)
          tooth.position.x += (targetX - tooth.position.x) * damping
          tooth.position.y += (targetY + Math.sin(time * 0.65) * 0.06 - tooth.position.y) * damping
          tooth.rotation.y = time * 0.12 + scrollProgress * Math.PI * 6 + pointer.x * 0.1
          tooth.rotation.x = Math.sin(time * 0.34) * 0.08 + pointer.y * 0.12
          rings.rotation.y = time * 0.12
          tooth.scale.setScalar(mobile ? 0.72 : side === 'form-left' ? 0.68 : 0.9)
          renderer.render(scene, camera)
        }

        visibilityHandler = () => {
          if (document.hidden) {
            cancelAnimationFrame(frame)
            frame = 0
          } else if (!frame) {
            clock.getDelta()
            frame = requestAnimationFrame(animate)
          }
        }
        document.addEventListener('visibilitychange', visibilityHandler)
        frame = requestAnimationFrame(animate)
      } catch {
        if (!disposed) canvas.dataset.unavailable = 'true'
      }
    }

    if ('requestIdleCallback' in window) {
      idleCallback = true
      idleHandle = window.requestIdleCallback(start, { timeout: 1800 })
    } else {
      idleHandle = window.setTimeout(start, 300)
    }
    return () => {
      disposed = true
      if (idleCallback) window.cancelIdleCallback(idleHandle)
      else window.clearTimeout(idleHandle)
      cancelAnimationFrame(frame)
      resizeObserver?.disconnect()
      if (pointerHandler) window.removeEventListener('pointermove', pointerHandler)
      if (visibilityHandler) document.removeEventListener('visibilitychange', visibilityHandler)
      if (sideHandler) {
        window.removeEventListener('scroll', sideHandler)
        window.removeEventListener('resize', sideHandler)
      }
      scene?.traverse((object) => {
        object.geometry?.dispose()
        const materials = Array.isArray(object.material) ? object.material : object.material ? [object.material] : []
        materials.forEach((material) => material.dispose())
      })
      renderer?.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="tooth-scene" role="img" aria-label="A softly rotating 3D tooth" />
}
