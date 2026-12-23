import React, { useMemo, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Float({ children, speed = 1, rotationIntensity = 0.2, floatIntensity = 0.4 }) {
  const ref = useRef();
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.y = Math.sin(t) * floatIntensity * 0.22;
    ref.current.rotation.x = Math.cos(t * 0.6) * rotationIntensity * 0.14;
    ref.current.rotation.z = Math.sin(t * 0.5) * rotationIntensity * 0.14;
  });

  return <group ref={ref}>{children}</group>;
}

function AmbientParticles({ count = 65 }) {
  const pointsRef = useRef();

  const geometry = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14 + 2.2;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.018;
    pointsRef.current.position.y = Math.sin(t * 0.22) * 0.1;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#6EE7B7"
        size={0.055}
        transparent
        opacity={0.58}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function createPaperTexture(title, subtitle, lines) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 680);
  grad.addColorStop(0, '#0D261F');
  grad.addColorStop(1, '#071512');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 680);

  ctx.strokeStyle = 'rgba(45, 212, 191, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 476, 644);

  ctx.fillStyle = '#2DD4BF';
  ctx.fillRect(46, 52, 74, 5);

  ctx.fillStyle = '#6EE7B7';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText(subtitle, 46, 94);

  ctx.fillStyle = '#ECFDF5';
  ctx.font = '700 38px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(title, 46, 152);

  ctx.strokeStyle = 'rgba(110, 231, 183, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(46, 186);
  ctx.lineTo(466, 186);
  ctx.stroke();

  let y = 240;
  lines.forEach((line, idx) => {
    ctx.fillStyle = '#2DD4BF';
    ctx.font = '600 17px "JetBrains Mono", monospace';
    ctx.fillText(`Q.${idx + 1}`, 46, y);

    ctx.fillStyle = '#D1FAE5';
    ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(line, 102, y);

    ctx.fillStyle = 'rgba(110, 231, 183, 0.20)';
    ctx.fillRect(102, y + 20, 320 - (idx % 2) * 55, 4);
    ctx.fillRect(102, y + 34, 250 + (idx % 2) * 35, 3);
    y += 92;
  });

  ctx.fillStyle = 'rgba(159, 189, 178, 0.65)';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText('EXAM BUDDY // DU ARCHIVE', 46, 624);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createBookPageTexture(side = 'left') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#F0FDF8';
  ctx.fillRect(0, 0, 512, 680);

  const shadowGrad =
    side === 'left'
      ? ctx.createLinearGradient(410, 0, 512, 0)
      : ctx.createLinearGradient(0, 0, 102, 0);
  shadowGrad.addColorStop(0, side === 'left' ? 'rgba(5,12,10,0)' : 'rgba(5,12,10,0.28)');
  shadowGrad.addColorStop(1, side === 'left' ? 'rgba(5,12,10,0.28)' : 'rgba(5,12,10,0)');
  ctx.fillStyle = shadowGrad;
  ctx.fillRect(side === 'left' ? 410 : 0, 0, 102, 680);

  ctx.fillStyle = '#059669';
  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.fillText(side === 'left' ? 'CHAPTER 01 // NOTES' : 'PYQ INDEX // SEM 01', 48, 72);

  ctx.fillStyle = '#062019';
  ctx.font = '700 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(side === 'left' ? 'Organic Synthesis' : 'Exam Essentials', 48, 118);

  for (let i = 0; i < 15; i++) {
    const yy = 168 + i * 29;
    ctx.fillStyle = i % 5 === 0 ? 'rgba(16,185,129,0.58)' : 'rgba(6,32,25,0.18)';
    const w = i % 4 === 3 ? 280 : 395;
    ctx.fillRect(48, yy, w, 2.5);
  }

  ctx.fillStyle = 'rgba(6,32,25,0.55)';
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillText(side === 'left' ? '01' : '02', side === 'left' ? 48 : 428, 636);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createCurvedPageGeometry(width, height, direction = 1) {
  const geom = new THREE.PlaneGeometry(width, height, 28, 4);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const rawX = pos.getX(i);
    const x = rawX + (width / 2) * direction;
    const t = Math.abs(x) / width;
    const arch = Math.sin(t * Math.PI * 0.92) * 0.3 - t * t * 0.08;
    pos.setX(i, x);
    pos.setZ(i, arch);
  }
  geom.computeVertexNormals();
  return geom;
}

function OpenBookSculpture() {
  const bookRef = useRef();

  const { leftGeom, rightGeom, leftTex, rightTex } = useMemo(() => ({
    leftGeom: createCurvedPageGeometry(1.58, 2.15, -1),
    rightGeom: createCurvedPageGeometry(1.58, 2.15, 1),
    leftTex: createBookPageTexture('left'),
    rightTex: createBookPageTexture('right'),
  }), []);

  useEffect(() => () => {
    leftGeom.dispose();
    rightGeom.dispose();
    leftTex.dispose();
    rightTex.dispose();
  }, [leftGeom, rightGeom, leftTex, rightTex]);

  useFrame((state) => {
    if (!bookRef.current) return;
    bookRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.025;
  });

  return (
    <group ref={bookRef} rotation={[-0.36, -0.32, 0.06]}>
      <mesh position={[0, 0, -0.04]}>
        <cylinderGeometry args={[0.11, 0.11, 2.34, 24]} />
        <meshStandardMaterial color="#10B981" metalness={0.55} roughness={0.22} emissive="#047857" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[-0.86, 0, -0.08]} rotation={[0, 0.14, 0]}>
        <boxGeometry args={[1.68, 2.3, 0.05]} />
        <meshStandardMaterial color="#0A221B" metalness={0.45} roughness={0.32} />
      </mesh>
      <mesh position={[0.86, 0, -0.08]} rotation={[0, -0.14, 0]}>
        <boxGeometry args={[1.68, 2.3, 0.05]} />
        <meshStandardMaterial color="#0A221B" metalness={0.45} roughness={0.32} />
      </mesh>
      <mesh position={[-0.8, 0, -0.01]} rotation={[0, 0.11, 0]}>
        <boxGeometry args={[1.56, 2.12, 0.07]} />
        <meshStandardMaterial color="#A7F3D0" roughness={0.78} />
      </mesh>
      <mesh position={[0.8, 0, -0.01]} rotation={[0, -0.11, 0]}>
        <boxGeometry args={[1.56, 2.12, 0.07]} />
        <meshStandardMaterial color="#A7F3D0" roughness={0.78} />
      </mesh>
      <mesh geometry={leftGeom} position={[0, 0, 0.04]}>
        <meshStandardMaterial map={leftTex} roughness={0.68} metalness={0.04} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={rightGeom} position={[0, 0, 0.04]}>
        <meshStandardMaterial map={rightTex} roughness={0.68} metalness={0.04} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.1, -1.02, 0.12]} rotation={[0.25, 0, -0.08]}>
        <boxGeometry args={[0.12, 0.72, 0.014]} />
        <meshStandardMaterial color="#2DD4BF" roughness={0.28} emissive="#0D9488" emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
}

function GraduationCap({ position }) {
  const capRef = useRef();
  useFrame((state) => {
    if (!capRef.current) return;
    capRef.current.rotation.y = state.clock.elapsedTime * 0.3;
  });

  return (
    <group ref={capRef} position={position} rotation={[0.26, 0.4, -0.14]} scale={0.68}>
      <mesh position={[0, 0.24, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[1.38, 0.07, 1.38]} />
        <meshStandardMaterial color="#0D261F" metalness={0.5} roughness={0.26} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.48, 0.56, 0.44, 24]} />
        <meshStandardMaterial color="#12342A" metalness={0.4} roughness={0.34} />
      </mesh>
      <mesh position={[0, 0.29, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.06, 16]} />
        <meshStandardMaterial color="#2DD4BF" metalness={0.65} roughness={0.2} emissive="#2DD4BF" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.38, 0.26, 0.22]} rotation={[0, -0.5, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, 0.84, 8]} />
        <meshStandardMaterial color="#6EE7B7" roughness={0.3} />
      </mesh>
      <mesh position={[0.72, 0.02, 0.42]}>
        <coneGeometry args={[0.095, 0.42, 12]} />
        <meshStandardMaterial color="#10B981" roughness={0.3} emissive="#059669" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

function OrbitalAtom({ position, scale = 0.5 }) {
  const e1Ref = useRef();
  const e2Ref = useRef();
  const e3Ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (e1Ref.current) e1Ref.current.position.set(Math.cos(t * 1.4) * 0.95, Math.sin(t * 1.4) * 0.95, 0);
    if (e2Ref.current) e2Ref.current.position.set(Math.cos(t * 1.1 + 2) * 0.95, 0, Math.sin(t * 1.1 + 2) * 0.95);
    if (e3Ref.current) e3Ref.current.position.set(0, Math.cos(t * 1.6 + 4) * 0.95, Math.sin(t * 1.6 + 4) * 0.95);
  });

  return (
    <group position={position} scale={scale}>
      <mesh>
        <sphereGeometry args={[0.21, 24, 24]} />
        <meshStandardMaterial color="#10B981" metalness={0.5} roughness={0.18} emissive="#059669" emissiveIntensity={0.55} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.95, 0.022, 12, 48]} />
        <meshStandardMaterial color="#6EE7B7" opacity={0.78} transparent emissive="#10B981" emissiveIntensity={0.2} />
      </mesh>
      <mesh ref={e1Ref}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#2DD4BF" emissive="#2DD4BF" emissiveIntensity={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.95, 0.022, 12, 48]} />
        <meshStandardMaterial color="#5EEAD4" opacity={0.72} transparent />
      </mesh>
      <mesh ref={e2Ref}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#ECFDF5" emissive="#34D399" emissiveIntensity={0.7} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.95, 0.022, 12, 48]} />
        <meshStandardMaterial color="#34D399" opacity={0.62} transparent />
      </mesh>
      <mesh ref={e3Ref}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#6EE7B7" emissive="#10B981" emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
}

function FloatingPencil({ position }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.4 + 0.5;
  });

  return (
    <group ref={ref} position={position} rotation={[0.3, 0.2, -0.78]} scale={0.64}>
      <mesh>
        <cylinderGeometry args={[0.09, 0.09, 2.2, 6]} />
        <meshStandardMaterial color="#10B981" roughness={0.28} metalness={0.48} emissive="#047857" emissiveIntensity={0.28} />
      </mesh>
      <mesh position={[0, 1.18, 0]}>
        <cylinderGeometry args={[0.095, 0.095, 0.18, 12]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.18} />
      </mesh>
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.18, 12]} />
        <meshStandardMaterial color="#2DD4BF" roughness={0.4} />
      </mesh>
      <mesh position={[0, -1.28, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.09, 0.36, 12]} />
        <meshStandardMaterial color="#ECFDF5" roughness={0.62} />
      </mesh>
      <mesh position={[0, -1.48, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.025, 0.1, 10]} />
        <meshStandardMaterial color="#050C0A" />
      </mesh>
    </group>
  );
}

function MinimalFloatingSheets() {
  const sheets = useMemo(
    () => [
      {
        pos: [2.15, 0.65, -1.1],
        rot: [-0.14, -0.45, 0.1],
        scale: 0.56,
        tex: createPaperTexture('Calculus & LA', 'GE-MATH // PYQ', [
          'Differential Equations',
          'Eigenvalues & Vectors',
          'Multivariable Limits',
        ]),
      },
      {
        pos: [1.85, -1.45, -1.35],
        rot: [0.16, -0.32, -0.06],
        scale: 0.48,
        tex: createPaperTexture('Physical Chem', 'CHEM-03 // PYQ', [
          'Gaseous State Laws',
          'Ionic Equilibria',
          'Surface Tension',
        ]),
      },
    ],
    []
  );

  useEffect(() => () => sheets.forEach((s) => s.tex.dispose()), [sheets]);

  return (
    <group>
      {sheets.map((s, idx) => (
        <Float key={idx} speed={1.1 + idx * 0.2} rotationIntensity={0.22} floatIntensity={0.4}>
          <mesh position={s.pos} rotation={s.rot} scale={s.scale}>
            <planeGeometry args={[1.5, 2.0]} />
            <meshStandardMaterial map={s.tex} side={THREE.DoubleSide} transparent opacity={0.96} roughness={0.48} metalness={0.16} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function AcademicRig() {
  const rigRef = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1280));

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const t = state.clock.elapsedTime;
    const targetY = pointer.current.x * 0.34 + Math.sin(t * 0.28) * 0.08;
    const targetX = pointer.current.y * 0.18;
    rigRef.current.rotation.y = THREE.MathUtils.damp(rigRef.current.rotation.y, targetY, 3.2, delta);
    rigRef.current.rotation.x = THREE.MathUtils.damp(rigRef.current.rotation.x, targetX, 3.2, delta);
  });

  // Always keep 3D focal cluster neatly on the right — zero overlap with headline/creator card
  const isDesktop = vw >= 1024;
  const isTablet = vw >= 680 && vw < 1024;
  const groupX = isDesktop ? 2.55 : isTablet ? 2.15 : 1.15;
  const groupY = isDesktop ? 0.06 : 0.35;
  const groupScale = isDesktop ? 0.78 : isTablet ? 0.62 : 0.44;

  return (
    <group ref={rigRef} position={[groupX, groupY, 0]} scale={groupScale}>
      <Float speed={1.25} rotationIntensity={0.18} floatIntensity={0.32}>
        <OpenBookSculpture />
      </Float>

      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.34}>
        <GraduationCap position={[0.15, 1.88, 0.1]} />
      </Float>

      <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.32}>
        <FloatingPencil position={[1.4, -0.45, 0.95]} />
      </Float>

      <Float speed={1.15} floatIntensity={0.3}>
        <OrbitalAtom position={[1.95, 1.55, 0.05]} scale={0.46} />
      </Float>

      <MinimalFloatingSheets />

      {/* Single refined glowing orbital ring */}
      <mesh rotation={[Math.PI / 2.5, 0.22, 0]} position={[0, 0, -0.4]}>
        <torusGeometry args={[2.45, 0.014, 12, 120]} />
        <meshStandardMaterial color="#10B981" opacity={0.48} transparent metalness={0.5} roughness={0.25} emissive="#059669" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.12, 9.6], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.78} color="#D1FAE5" />
      <directionalLight position={[6, 8, 7]} intensity={2.05} color="#F8FAFC" />
      <directionalLight position={[-6, 3, 5]} intensity={1.3} color="#34D399" />
      <pointLight position={[3, -3, 4]} intensity={1.35} color="#2DD4BF" distance={16} />

      <AcademicRig />

      {!reducedMotion && <AmbientParticles count={65} />}
    </Canvas>
  );
}
