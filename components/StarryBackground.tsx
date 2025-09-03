"use client"

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function StarryBackground() {
  const mountRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene>()
  const rendererRef = useRef<THREE.WebGLRenderer>()
  const cameraRef = useRef<THREE.PerspectiveCamera>()

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })

    sceneRef.current = scene
    cameraRef.current = camera
    rendererRef.current = renderer

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    const starGeometry = new THREE.BufferGeometry()
    const starCount = 500
    const starPositions = new Float32Array(starCount * 3)
    const starColors = new Float32Array(starCount * 3)
    const starSizes = new Float32Array(starCount)

    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 2000
      starPositions[i + 1] = (Math.random() - 0.5) * 2000
      starPositions[i + 2] = (Math.random() - 0.5) * 2000

      const color = new THREE.Color()
      const colorChoice = Math.random()
      
      if (colorChoice < 0.4) {
        color.setHSL(0.6, 0.8, 0.8)
      } else if (colorChoice < 0.7) {
        color.setHSL(0.75, 0.7, 0.9)
      } else {
        color.setHSL(0.12, 0.9, 0.7)
      }

      starColors[i] = color.r
      starColors[i + 1] = color.g
      starColors[i + 2] = color.b

      starSizes[i / 3] = Math.random() * 2 + 1
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3))
    starGeometry.setAttribute('size', new THREE.BufferAttribute(starSizes, 1))

    const starMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 }
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        uniform float time;
        
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float twinkle = sin(time * 2.0 + position.x * 0.01) * 0.5 + 0.5;
          gl_PointSize = size * (300.0 / -mvPosition.z) * (0.5 + twinkle * 0.5);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        
        void main() {
          float r = distance(gl_PointCoord, vec2(0.5, 0.5));
          if (r > 0.5) discard;
          
          float alpha = 1.0 - smoothstep(0.0, 0.5, r);
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending
    })

    const stars = new THREE.Points(starGeometry, starMaterial)
    scene.add(stars)

    const nebulaGeometry = new THREE.PlaneGeometry(500, 500, 1, 1)
    const nebulaMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        opacity: { value: 0.3 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform float opacity;
        varying vec2 vUv;
        
        float noise(vec2 p) {
          return sin(p.x * 10.0 + time * 0.5) * sin(p.y * 10.0 + time * 0.3) * 0.5 + 0.5;
        }
        
        void main() {
          vec2 uv = vUv;
          float n1 = noise(uv * 2.0);
          float n2 = noise(uv * 3.0 + vec2(time * 0.1));
          
          float finalNoise = (n1 + n2 * 0.5) / 1.5;
          
          vec3 color1 = vec3(0.2, 0.4, 1.0);
          vec3 color2 = vec3(0.8, 0.2, 1.0);
          
          vec3 finalColor = mix(color1, color2, finalNoise);
          
          gl_FragColor = vec4(finalColor, opacity * finalNoise * 0.6);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending
    })

    const nebula1 = new THREE.Mesh(nebulaGeometry, nebulaMaterial.clone())
    nebula1.position.set(-200, 100, -300)
    nebula1.rotation.z = Math.PI / 4
    scene.add(nebula1)

    const nebula2 = new THREE.Mesh(nebulaGeometry, nebulaMaterial.clone())
    nebula2.position.set(300, -150, -400)
    nebula2.rotation.z = -Math.PI / 3
    scene.add(nebula2)

    camera.position.z = 1

    const shootingStars: THREE.Mesh[] = []
    
    const createShootingStar = () => {
      const geometry = new THREE.CylinderGeometry(0.1, 0.5, 20, 8)
      const material = new THREE.MeshBasicMaterial({ 
        color: Math.random() > 0.5 ? 0x4a9eff : 0xffd700,
        transparent: true,
        opacity: 0.8
      })
      const star = new THREE.Mesh(geometry, material)
      
      star.position.set(
        (Math.random() - 0.5) * 1000,
        Math.random() * 500 + 200,
        (Math.random() - 0.5) * 500
      )
      
      star.rotation.z = Math.PI / 2 + (Math.random() - 0.5) * 0.5
      
      scene.add(star)
      shootingStars.push(star)
      
      setTimeout(() => {
        scene.remove(star)
        const index = shootingStars.indexOf(star)
        if (index > -1) shootingStars.splice(index, 1)
      }, 3000)
    }

    const shootingStarInterval = setInterval(createShootingStar, 8000)

    let time = 0
    const animate = () => {
      requestAnimationFrame(animate)
      
      time += 0.01
      
      if (starMaterial.uniforms) {
        starMaterial.uniforms.time.value = time
      }
      
      ;[nebula1, nebula2].forEach((nebula, index) => {
        if (nebula.material instanceof THREE.ShaderMaterial && nebula.material.uniforms) {
          nebula.material.uniforms.time.value = time
        }
        nebula.rotation.z += 0.0005 * (index + 1)
      })

      stars.rotation.y += 0.0002
      
      shootingStars.forEach((star) => {
        star.position.x -= 5
        star.position.y -= 2
        if (star.position.x < -500) {
          scene.remove(star)
          const index = shootingStars.indexOf(star)
          if (index > -1) shootingStars.splice(index, 1)
        }
      })

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      if (!camera || !renderer) return
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      clearInterval(shootingStarInterval)
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 -z-10"
      style={{ pointerEvents: 'none' }}
    />
  )
}