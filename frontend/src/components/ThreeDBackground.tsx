"use client"

import { useRef, useState, useEffect } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, OrbitControls, Float, Text3D, Sphere, MeshDistortMaterial } from "@react-three/drei"
import type { Group } from "three"


interface ThreeDBackgroundProps {
  showLogo?: boolean
  showGridPoints?: boolean
  showParticles?: boolean
  showDataFlow?: boolean
  showOrbitControls?: boolean
  backgroundColor?: string
}


export function ThreeDBackground({
  showLogo = true,
  showGridPoints = true,
  showParticles = true,
  showDataFlow = true,
  showOrbitControls = true,
  backgroundColor = "#050505",
}: ThreeDBackgroundProps) {
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
      <color attach="background" args={[backgroundColor]} />
      <fog attach="fog" args={[backgroundColor, 10, 40]} />
      <ambientLight intensity={0.2} />
      <Environment preset="city" />


      {showOrbitControls && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.4}
          autoRotate
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 2.5}
          maxPolarAngle={Math.PI / 1.5}
        />
      )}


      {showLogo && (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <Logo position={[0, 1, 0]} />
        </Float>
      )}


      {showGridPoints && <GridPoints />}
      {showParticles && <FloatingParticles />}
      {showDataFlow && <DataFlowLines />}
    </Canvas>
  )
}


function Logo({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<Group>(null)


  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.3) * 0.2
    }
  })


  return (
    <group ref={groupRef} position={position}>
      <Text3D
        font="/fonts/Geist_Bold.json"
        size={1.5}
        height={0.2}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.02}
        bevelOffset={0}
        bevelSegments={5}
        position={[-4.5, 0, 0]}
      >
        Algo
        <meshStandardMaterial color="#14b8a6" metalness={0.8} roughness={0.2} />
      </Text3D>


      <Text3D
        font="/fonts/Geist_Bold.json"
        size={1.5}
        height={0.2}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.02}
        bevelOffset={0}
        bevelSegments={5}
        position={[0.2, 0, 0]}
      >
        Sensei
        <meshStandardMaterial color="#f0f0f0" metalness={0.8} roughness={0.2} />
      </Text3D>
    </group>
  )
}


function GridPoints() {
  const pointsRef = useRef<Group>(null)
  const [points, setPoints] = useState<Array<[number, number, number]>>([])


  useEffect(() => {
    const gridSize = 10
    const spacing = 2
    const newPoints: Array<[number, number, number]> = []


    for (let x = -gridSize; x <= gridSize; x += spacing) {
      for (let z = -gridSize; z <= gridSize; z += spacing) {
        const distance = Math.sqrt(x * x + z * z)
        if (distance > 5) {
          newPoints.push([x, -3, z])
        }
      }
    }


    setPoints(newPoints)
  }, [])


  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.05
    }
  })


  return (
    <group ref={pointsRef}>
      {points.map((position, i) => (
        <mesh key={i} position={position}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color="#14b8a6" emissive="#14b8a6" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  )
}


function FloatingParticles() {
  const particlesRef = useRef<Group>(null)
  const [particles, setParticles] = useState<
    Array<{
      position: [number, number, number]
      speed: number
      size: number
      color: string
    }>
  >([])


  useEffect(() => {
    const count = 50
    const newParticles = []


    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 5 + Math.random() * 10
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      const y = (Math.random() - 0.5) * 10


      newParticles.push({
        position: [x, y, z],
        speed: 0.2 + Math.random() * 0.3,
        size: 0.05 + Math.random() * 0.1,
        color: Math.random() > 0.7 ? "#14b8a6" : "#f0f0f0",
      })
    }


    setParticles(newParticles)
  }, [])


  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.children.forEach((particle, i) => {
        const data = particles[i]
        particle.position.y += data.speed * 0.02
        if (particle.position.y > 5) {
          particle.position.y = -5
        }
      })
    }
  })


  return (
    <group ref={particlesRef}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[particle.size, 16, 16]} />
          <meshStandardMaterial
            color={particle.color}
            emissive={particle.color}
            emissiveIntensity={0.5}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  )
}


function DataFlowLines() {
  const linesRef = useRef<Group>(null)


  useFrame(({ clock }) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = clock.getElapsedTime() * 0.1
    }
  })


  return (
    <group ref={linesRef} position={[0, 0, 0]}>
      <Sphere args={[8, 32, 32]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#14b8a6"
          attach="material"
          distort={0.3}
          speed={2}
          wireframe
          transparent
          opacity={0.2}
        />
      </Sphere>
    </group>
  )
}
