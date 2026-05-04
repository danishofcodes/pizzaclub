'use client'
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, Float, Environment } from '@react-three/drei'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

// ── 3D Model ──────────────────────────────────────────────────────
function PizzaModel() {
  const { scene } = useGLTF('/models/Pizza.glb')
  const ref = useRef<any>(null)

  useFrame(() => {
    if (ref.current) ref.current.rotation.y += 0.003
  })

  return (
    <Float speed={1.8} rotationIntensity={0.3} floatIntensity={1.2}>
      <primitive ref={ref} object={scene} scale={8} position={[0, -0.1, 0]}  />
    </Float>
  )
}

// ── Hero ──────────────────────────────────────────────────────────
export default function HeroSection() {
  const taglineRef = useRef(null)
  const line1Ref   = useRef(null)
  const line2Ref   = useRef(null)
  const line3Ref   = useRef(null)
  const subRef     = useRef(null)
  const btnsRef    = useRef(null)
  const statsRef   = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.fromTo(taglineRef.current, { opacity: 0, y: 20  }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo(line1Ref.current,   { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.7 }, '-=0.2')
      .fromTo(line2Ref.current,   { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.7 }, '-=0.5')
      .fromTo(line3Ref.current,   { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.7 }, '-=0.5')
      .fromTo(subRef.current,     { opacity: 0, y: 20  }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      .fromTo(btnsRef.current,    { opacity: 0, y: 30  }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      .fromTo(statsRef.current,   { opacity: 0, y: 20  }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.2')
  }, [])

  return (
    <section className="relative w-full min-h-screen bg-[#080808] overflow-hidden">

      {/* Ambient glows */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#C0392B] opacity-10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-[#F1C40F] opacity-5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 min-h-screen flex flex-col md:flex-row items-center pt-8 pb-12 gap-8">

        {/* ── LEFT — Copy ── */}
        <div className="flex flex-col justify-center w-full md:w-1/2 text-left">

          {/* Tagline pill */}
          <div ref={taglineRef} className="inline-flex items-center gap-2 mb-6 w-fit">
            <span className="w-2 h-2 rounded-full bg-[#C0392B] animate-pulse" />
            <span className="font-bebas tracking-[0.25em] text-[#C0392B] text-sm uppercase">
              Wood-Fired Artisan Pizza · Made Fresh Daily
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-bebas leading-[0.9] mb-6">
            <span ref={line1Ref} className="block text-[#F5EDD8] text-[17vw] md:text-[8vw]">HOT.</span>
            <span ref={line2Ref} className="block text-[#F5EDD8] text-[17vw] md:text-[8vw]">CRISPY.</span>
            <span ref={line3Ref} className="block text-[#F1C40F] text-[17vw] md:text-[8vw]">LEGENDARY.</span>
          </h1>

          {/* Sub copy */}
          <p ref={subRef} className="text-[#A89880] text-base md:text-lg leading-relaxed mb-8 max-w-md font-body">
            Stone-baked crusts, premium toppings, and secret house sauces —
            every pizza crafted to order, delivered hot to your door.
          </p>

          {/* CTA Buttons */}
          <div ref={btnsRef} className="flex flex-wrap items-center gap-4 mb-10">
        <a
  href="/order"
  className="bg-[#C0392B] text-white font-bebas tracking-widest text-xl px-10 py-4 rounded-full hover:bg-[#E74C3C] active:scale-95 transition-all duration-200"
>
  ORDER NOW →
</a>

<a
  href="/menu"
  className="border border-[#F5EDD8]/30 text-[#F5EDD8] font-bebas tracking-widest text-xl px-10 py-4 rounded-full hover:border-[#F5EDD8] hover:bg-white/5 transition-all duration-200"
>
  VIEW MENU
</a>
          </div>

          {/* Social proof stats */}
          <div ref={statsRef} className="flex items-center gap-8 border-t border-white/10 pt-6">
            <div>
              <p className="font-bebas text-[#F1C40F] text-3xl">12+</p>
              <p className="text-[#A89880] text-xs tracking-widest uppercase font-body">Signature Pizzas</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div>
              <p className="font-bebas text-[#F1C40F] text-3xl">500°</p>
              <p className="text-[#A89880] text-xs tracking-widest uppercase font-body">Stone Oven Temp</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div>
              <p className="font-bebas text-[#F1C40F] text-3xl">4.9★</p>
              <p className="text-[#A89880] text-xs tracking-widest uppercase font-body">Google Rating</p>
            </div>
          </div>

        </div>

        {/* ── RIGHT — 3D Canvas ── */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-screen">
          {/* <Canvas camera={{ position: [0, 8, 6], fov: 42 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 2, 5]}  intensity={1.5} color="#ffffff" />
            <pointLight       position={[-4, -2, 2]} intensity={2}   color="#C0392B" />
            <pointLight       position={[4,  4,  4]} intensity={0.8} color="#F1C40F" />
            <Environment preset="city" />
            <PizzaModel />
          </Canvas> */}

          <Canvas camera={{ position: [1.5, 2, 4], fov: 50 }} gl={{ toneMappingExposure: 3}}>
  <ambientLight intensity={0.2} />

  <directionalLight
    position={[5, 8, 5]}
    intensity={0.8}
    color="#ffffff"
  />

  <pointLight
    position={[-4, -2, 2]}
    intensity={0.5}
    color="#C0392B"
  />

  {/* <Environment preset="city" intensity={0.3} /> */}

  <PizzaModel />
</Canvas>
        </div>

      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-body text-[#F5EDD8] text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-[#F5EDD8] animate-pulse" />
      </div>

    </section>
  )
}