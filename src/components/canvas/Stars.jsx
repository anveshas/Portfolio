import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

// Slowly rotating star field that leans gently toward the pointer.
const Stars = (props) => {
  const ref = useRef();
  const group = useRef();
  const [sphere] = useState(() => random.inSphere(new Float32Array(4500), { radius: 1.2 }));

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 25;
    ref.current.rotation.y -= delta / 35;
    const pointer = state.pointer ?? state.mouse;
    group.current.rotation.x += (pointer.y * 0.08 - group.current.rotation.x) * 0.04;
    group.current.rotation.y += (pointer.x * 0.12 - group.current.rotation.y) * 0.04;
  });

  return (
    <group ref={group}>
      <group rotation={[0, 0, Math.PI / 4]}>
        <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
          <PointMaterial transparent color='#b79bff' size={0.0022} sizeAttenuation depthWrite={false} opacity={0.7} />
        </Points>
      </group>
    </group>
  );
};

// Full-page background. Pointer events come from the page root so the canvas
// itself never blocks clicks.
const StarsCanvas = ({ className = "w-full h-auto absolute inset-0 z-[-1]" }) => (
  <div className={className} aria-hidden='true'>
    <Canvas
      camera={{ position: [0, 0, 1] }}
      dpr={[1, 1.5]}
      eventSource={document.getElementById("root")}
      eventPrefix='client'
    >
      <Suspense fallback={null}>
        <Stars />
      </Suspense>
      <Preload all />
    </Canvas>
  </div>
);

export default StarsCanvas;
