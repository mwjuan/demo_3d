import { useState, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { useSpring, animated } from '@react-spring/three'
import './App.css'

function Cube(props) {
  const [hovered, setHover] = useState(false)
  const [active, setActive] = useState(false)
  const { scale } = useSpring({ scale: active ? 1.5 : 1 })
  const mesh = useRef();

  useFrame(() => (mesh.current.rotation.x += 0.01))

  return (
    <animated.mesh ref={mesh}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      onClick={() => setActive(!active)}
      scale={scale}
    >
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial />
      <meshStandardMaterial color={hovered ? "hotpink" : "orange"} />
    </animated.mesh>
  )
}

function App() {
  return (
    <Canvas>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <Cube />
    </Canvas>
  )
}

export default App
