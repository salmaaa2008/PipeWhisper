import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function TestPipe() {
  return (
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.3, 0.3, 4, 32]} />
      <meshStandardMaterial color="#4C8299" metalness={0.7} roughness={0.35} />
    </mesh>
  )
}

export default function App() {
  return (
    <div style={{ background: '#071521', color: '#F4F7F9', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ padding: '1.25rem 2rem', borderBottom: '1px solid #102638', display: 'flex', justifyContent: 'space-between' }}>
        <strong style={{ letterSpacing: '0.12em' }}>PIPEWHISPER</strong>
        <span style={{ color: '#28B9D5', fontSize: '0.8rem' }}>DEMO SIMULATION</span>
      </header>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '3rem 2rem' }}>
        <h1 style={{ fontSize: '2.5rem', margin: 0 }}>PIPEWHISPER</h1>
        <p style={{ color: '#8A9AA6', maxWidth: 640 }}>
          Condition-Aware Acoustic Intelligence for Water Infrastructure.
        </p>

        <div style={{ height: 360, marginTop: '2rem', border: '1px solid #102638', borderRadius: 4 }}>
          <Canvas camera={{ position: [4, 3, 5], fov: 45 }}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 6, 4]} intensity={1.2} />
            <TestPipe />
            <OrbitControls />
          </Canvas>
        </div>
        <p style={{ color: '#8A9AA6', fontSize: '0.8rem' }}>
          3D smoke test. The real infrastructure scene replaces this.
        </p>
      </main>
    </div>
  )
}
