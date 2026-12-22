import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Machine } from './machine'

export function mountWorkshop(host: HTMLElement, onReady: () => void) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.25 : 1.5))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.38
  host.appendChild(renderer.domElement)
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-7.7, 7.7, 6, -6, .1, 100)
  const fullCamera = new THREE.Vector3(10, 12, 16)
  camera.position.copy(fullCamera)
  const target = new THREE.Vector3(0, .2, 0)
  camera.lookAt(target)
  const cream = new THREE.MeshStandardMaterial({ color: '#eee0ca', roughness: .75 })
  const ivory = new THREE.MeshStandardMaterial({ color: '#fff2dd', roughness: .55 })
  const clay = new THREE.MeshStandardMaterial({ color: '#9e392d', roughness: .64 })
  const teal = new THREE.MeshStandardMaterial({ color: '#245a63', roughness: .6 })
  const gold = new THREE.MeshStandardMaterial({ color: '#bb8548', metalness: .72, roughness: .31 })
  const dark = new THREE.MeshStandardMaterial({ color: '#4f3c34', roughness: .7 })
  const pale = new THREE.MeshStandardMaterial({ color: '#dbc3a6', roughness: .8 })
  const group = new THREE.Group()
  scene.add(group)
  function box(w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number, radius = .08) {
    const obj = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, radius), material)
    obj.position.set(x, y, z); obj.castShadow = true; obj.receiveShadow = true; group.add(obj); return obj
  }
  function cylinder(r: number, h: number, material: THREE.Material, x: number, y: number, z: number) {
    const obj = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40), material)
    obj.position.set(x, y, z); obj.castShadow = true; obj.receiveShadow = true; group.add(obj); return obj
  }
  // A small physical instrument, not an abstract network: one track, four distinct tools.
  box(11.5, .45, 6.8, cream, 0, -.6, 0, .2)
  box(10.9, .07, 6.2, ivory, 0, -.33, 0, .09)
  for (const x of [-4.6, 4.6]) for (const z of [-2.5, 2.5]) cylinder(.19, .35, gold, x, -.99, z)
  for (const z of [.56, .78, 1.02]) box(9.4, .025, .026, gold, 0, -.26, z, .009)
  for (let i = 0; i < 47; i++) box(.017, .025, i % 5 === 0 ? .21 : .09, gold, -4.7 + i * .2, -.25, 2.65, .004)
  // Intake: folded envelope in a terracotta letterpress.
  box(2, .36, 1.8, clay, -3.85, -.05, .7, .13)
  box(1.6, .12, 1.32, gold, -3.85, .2, .7)
  const envelope = box(1.38, .09, 1.02, ivory, -3.85, .31, .7)
  envelope.rotation.y = -.1
  const fold = box(1.12, .025, .02, pale, -3.85, .36, .7); fold.rotation.y = .58
  box(.025, .025, .8, gold, -4.3, .37, .6)
  // Three specialist ceramic dies, each on its own brass socket.
  for (const [x, z, h] of [[-1.5, -.75, .95], [-.1, -1.1, 1.35], [-.45, .48, .73]]) {
    cylinder(.57, .12, gold, x, -.16, z)
    box(.92, h, .92, ivory, x, h / 2 - .08, z, .12)
    cylinder(.23, .035, teal, x, h - .05, z)
    cylinder(.11, .06, gold, x, h - .025, z)
    for (let i = 0; i < 3; i++) box(.36, .035, .025, pale, x, .2 + i * .14, z + .465, .006)
  }
  for (const x of [-2.8, -2.55, -2.3]) box(.1, .08, .48, gold, x, -.16, .8)
  // Verification caliper: two ceramic columns and a moving brass gate.
  box(.42, 2.4, .48, clay, 1.45, .85, -.15, .1)
  box(.42, 2.4, .48, clay, 1.45, .85, 1.65, .1)
  box(.48, .48, 2.28, clay, 1.45, 2, .75, .1)
  const gate = box(.13, .19, 1.55, gold, 1.45, .8, .75, .035)
  const lamp = cylinder(.12, .08, clay, 1.45, 2.29, .76)
  // Draft tray. There is deliberately no sending stage.
  box(2.12, .34, 2.04, teal, 3.87, -.03, .7, .13)
  box(1.82, .08, 1.7, dark, 3.87, .18, .7)
  const paper = box(1.56, .045, 1.38, ivory, 3.87, .27, .7, .025)
  const printLines: THREE.Mesh[] = []
  for (let i = 0; i < 4; i++) printLines.push(box(i === 0 ? .56 : 1.02, .013, .029, i === 0 ? clay : pale, 3.77, .3, .25 + i * .22, .005))
  const stamp = cylinder(.25, .04, teal, 4.32, .31, 1.14)
  const token = box(.66, .16, .88, gold, -3.5, .42, .8, .06)
  // Ceramic inset plaques use locally drawn, original textures.
  const textures: THREE.CanvasTexture[] = []
  for (const [index, x, label] of [[1, -3.8, 'INPUT'], [2, -1, 'AGENTS'], [3, 1.45, 'VERIFY'], [4, 3.9, 'DRAFT']] as const) {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128
    const ctx = cv.getContext('2d')!; ctx.fillStyle = '#eee0ca'; ctx.fillRect(0, 0, 512, 128)
    ctx.fillStyle = '#674835'; ctx.font = '500 34px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(`0${index}  /  ${label}`, 256, 80)
    const texture = new THREE.CanvasTexture(cv); texture.colorSpace = THREE.SRGBColorSpace; textures.push(texture)
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .425), new THREE.MeshBasicMaterial({ map: texture }))
    plaque.rotation.x = -Math.PI / 2; plaque.position.set(x, -.235, 2.12); group.add(plaque)
  }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: .13 }))
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.18; floor.receiveShadow = true; scene.add(floor)
  scene.add(new THREE.HemisphereLight('#fff7e6', '#89735d', 2.4))
  const sun = new THREE.DirectionalLight('#fff4dd', 5)
  sun.position.set(-3, 10, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.camera.left = -10; sun.shadow.camera.right = 10; sun.shadow.camera.top = 10; sun.shadow.camera.bottom = -10
  sun.shadow.normalBias = .03; sun.shadow.bias = -.0001; sun.shadow.radius = 4; scene.add(sun)
  let frame = 0; let visible = true; let active = true
  let state: Machine
  const mobile = () => host.clientWidth < 500
  let startTime = 0
  let startX = -3.5; let endX = -3.5
  let fromTarget = target.clone(); let toTarget = target.clone()
  function draw(now: number) {
    frame = 0
    if (!active || !visible || document.hidden || !state) return
    const progress = Math.min(1, (now - startTime) / 720)
    const easing = 1 - Math.pow(1 - progress, 3)
    token.position.x = THREE.MathUtils.lerp(startX, endX, easing)
    target.lerpVectors(fromTarget, toTarget, easing)
    const zoom = mobile() ? 1.65 : 1
    camera.position.copy(fullCamera).add(target); camera.lookAt(target); camera.zoom = zoom; camera.updateProjectionMatrix()
    gate.position.y = state.phase === 'verified' ? 1.75 : .8
    renderer.render(scene, camera)
    if (progress < 1) frame = requestAnimationFrame(draw)
    else onReady()
  }
  const render = () => { if (!frame) frame = requestAnimationFrame(draw) }
  function resize() {
    const w = host.clientWidth; const h = host.clientHeight
    renderer.setSize(w, h, false)
    camera.left = -7.5; camera.right = 7.5; camera.top = 7.5 * h / w; camera.bottom = -camera.top
    camera.updateProjectionMatrix(); render()
  }
  const ro = new ResizeObserver(resize); ro.observe(host)
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) render() }); io.observe(host)
  const wake = () => { if (!document.hidden) render() }; document.addEventListener('visibilitychange', wake)
  const lost = (event: Event) => { event.preventDefault(); active = false; host.classList.remove('ready') }
  renderer.domElement.addEventListener('webglcontextlost', lost)
  return {
    update(next: Machine) {
      state = next
      startX = token.position.x
      endX = next.phase === 'verified' ? 3.9 : next.phase === 'blocked' ? .9 : next.phase === 'routing' ? -.6 : -3.5
      const stationX = [-3.5, -.65, 1.45, 3.9][next.station]
      fromTarget = target.clone(); toTarget = new THREE.Vector3(mobile() ? stationX : 0, .25, 0)
      startTime = performance.now()
      paper.visible = next.phase === 'verified'; stamp.visible = paper.visible; printLines.forEach(line => { line.visible = paper.visible })
      lamp.material = next.phase === 'verified' ? teal : clay
      render()
    },
    dispose() {
      active = false; cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', wake)
      renderer.domElement.removeEventListener('webglcontextlost', lost)
      scene.traverse(obj => { if (obj instanceof THREE.Mesh) { obj.geometry.dispose(); if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose()); else obj.material.dispose() } })
      textures.forEach(t => t.dispose()); renderer.dispose(); renderer.domElement.remove()
    },
  }
}
