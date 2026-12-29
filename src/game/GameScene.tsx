import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, ContactShadows, Sky } from "@react-three/drei";
import { Physics, RigidBody, CuboidCollider } from "@react-three/rapier";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useGameStore } from "../store/gameStore";

function Sedan() {
  const body = useRef<any>(null);
  const wheels = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const { camera: cameraMode, paused, setSpeed } = useGameStore();
  const keys = useRef<Record<string, boolean>>({});
  const velocity = useRef(0);
  const steer = useRef(0);
  const yaw = useRef(0);
  const position = useRef(new THREE.Vector3(0, 0.7, 5));

  useEffect(() => {
    const down = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = true; };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);

  useFrame((_, delta) => {
    if (!body.current || paused) return;
    const dt = Math.min(delta, 0.04);
    const k = keys.current;
    if (k.w || k.arrowup) velocity.current = Math.min(velocity.current + 10 * dt, 24);
    else if (k.s || k.arrowdown) velocity.current = Math.max(velocity.current - 18 * dt, -7);
    else velocity.current *= Math.pow(0.985, dt * 60);
    const targetSteer = (k.a || k.arrowleft ? 1 : 0) - (k.d || k.arrowright ? 1 : 0);
    steer.current = THREE.MathUtils.damp(steer.current, targetSteer, 5, dt);
    yaw.current += steer.current * velocity.current * 0.018 * dt;
    const forward = new THREE.Vector3(Math.sin(yaw.current), 0, -Math.cos(yaw.current));
    position.current.addScaledVector(forward, velocity.current * dt);
    position.current.x = THREE.MathUtils.clamp(position.current.x, -19, 19);
    position.current.z = THREE.MathUtils.clamp(position.current.z, -42, 42);
    body.current.setNextKinematicTranslation(position.current);
    body.current.setNextKinematicRotation(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0), yaw.current));
    if (wheels.current) wheels.current.rotation.x -= velocity.current * dt / 0.34;
    setSpeed(Math.abs(velocity.current) * 3.6);
    const driverPos = new THREE.Vector3(0.34, 1.68, -0.28).applyAxisAngle(new THREE.Vector3(0,1,0), yaw.current).add(position.current);
    const thirdPos = new THREE.Vector3(0, 4.2, 8.5).applyAxisAngle(new THREE.Vector3(0,1,0), yaw.current).add(position.current);
    const target = cameraMode === "driver" ? driverPos : thirdPos;
    const look = cameraMode === "driver"
      ? position.current.clone().add(forward.clone().multiplyScalar(16)).add(new THREE.Vector3(0, 1.35, 0))
      : position.current.clone().add(new THREE.Vector3(0, 1.2, 0));
    camera.position.lerp(target, 1 - Math.exp(-5 * dt));
    camera.lookAt(look);
  });

  return (
    <RigidBody ref={body} type="kinematicPosition" colliders={false}>
      <CuboidCollider args={[1.05, 0.55, 2.35]} position={[0,0.55,0]}/>
      <group>
        <mesh castShadow position={[0,0.72,0]}><boxGeometry args={[2.05,0.62,4.65]}/><meshStandardMaterial color="#090d14" metalness={0.82} roughness={0.22}/></mesh>
        <mesh castShadow position={[0,1.22,-0.22]}><boxGeometry args={[1.75,0.68,2.05]}/><meshStandardMaterial color="#080c13" metalness={0.6} roughness={0.2}/></mesh>
        <mesh position={[0,1.22,0.83]}><boxGeometry args={[1.65,0.52,0.035]}/><meshStandardMaterial color="#172a3a" metalness={0.25} roughness={0.12} transparent opacity={0.65}/></mesh>
        <mesh position={[0,1.25,-1.28]}><boxGeometry args={[1.65,0.5,0.035]}/><meshStandardMaterial color="#172a3a" metalness={0.25} roughness={0.12} transparent opacity={0.65}/></mesh>
        <mesh position={[0,0.75,-2.34]}><boxGeometry args={[1.75,0.24,0.12]}/><meshStandardMaterial color="#8d9aa5" metalness={0.8}/></mesh>
        <mesh position={[0,0.75,2.34]}><boxGeometry args={[1.75,0.24,0.12]}/><meshStandardMaterial color="#252b33" metalness={0.7}/></mesh>
        {[-0.72,0.72].map(x => <group key={x}>
          <mesh position={[x,0.78,-2.39]}><boxGeometry args={[0.42,0.2,0.06]}/><meshStandardMaterial color="#f3e6c5" emissive="#e9d4a3" emissiveIntensity={0.8}/></mesh>
          <mesh position={[x,0.78,2.39]}><boxGeometry args={[0.42,0.2,0.06]}/><meshStandardMaterial color="#a51d22" emissive="#8a1017" emissiveIntensity={0.7}/></mesh>
        </group>)}
        <group ref={wheels}>
          {[-1,1].flatMap(x => [-1.48,1.48].map(z => <mesh key={`${x}-${z}`} rotation={[0,0,Math.PI/2]} position={[x*1.02,0.42,z]} castShadow><cylinderGeometry args={[0.36,0.36,0.22,24]}/><meshStandardMaterial color="#101114" roughness={0.92}/></mesh>))}
        </group>
        <mesh position={[0,0.56,-2.42]}><boxGeometry args={[0.45,0.12,0.04]}/><meshStandardMaterial color="#d6d9dc" metalness={0.6}/></mesh>
      </group>
    </RigidBody>
  );
}

function Road() {
  return <group>
    <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,-0.04,0]}><planeGeometry args={[42,110]}/><meshStandardMaterial color="#252a30" roughness={0.96}/></mesh>
    {[-1,1].map(x => <mesh key={x} rotation={[-Math.PI/2,0,0]} position={[x*9,-0.02,0]}><planeGeometry args={[0.12,110]}/><meshStandardMaterial color="#d9d0b7"/></mesh>)}
    {Array.from({length:18},(_,i)=><mesh key={i} rotation={[-Math.PI/2,0,0]} position={[0,0, -50+i*6]}><planeGeometry args={[0.16,2.7]}/><meshStandardMaterial color="#d7d1c4"/></mesh>)}
    {[-1,1].map(side => <group key={side}>
      <mesh receiveShadow position={[side*15,0.15,0]}><boxGeometry args={[8,0.3,110]}/><meshStandardMaterial color="#777a77"/></mesh>
      {Array.from({length:8},(_,i)=><group key={i} position={[side*17,0,-46+i*13]}>
        <mesh position={[0,2.5,0]} castShadow><cylinderGeometry args={[0.12,0.18,5,8]}/><meshStandardMaterial color="#554b3d"/></mesh>
        <mesh position={[0,5.4,0]} castShadow><sphereGeometry args={[2.1,10,8]}/><meshStandardMaterial color="#294d3b" roughness={1}/></mesh>
      </group>)}
    </group>)}
  </group>;
}

function Buildings() {
  return <group>
    {[-1,1].map(side => Array.from({length:5},(_,i)=><group key={`${side}-${i}`} position={[side*24,0,-36+i*18]}>
      <mesh castShadow receiveShadow position={[0,5,0]}><boxGeometry args={[10,10,12]}/><meshStandardMaterial color={i%2 ? "#a9a79d" : "#9da9ad"} roughness={0.75}/></mesh>
      {Array.from({length:3},(_,j)=><mesh key={j} position={[side*-5.08,3+j*2.6,0]}><boxGeometry args={[0.04,1.2,8.5]}/><meshStandardMaterial color="#243c4d" metalness={0.2} roughness={0.25}/></mesh>)}
    </group>))}
    <group position={[0,0,-47]}>
      <mesh castShadow position={[0,4,0]}><boxGeometry args={[22,8,8]}/><meshStandardMaterial color="#c0b9a9" roughness={0.7}/></mesh>
      <mesh position={[0,8.2,0]}><boxGeometry args={[23,0.5,9]}/><meshStandardMaterial color="#d7cdb9"/></mesh>
      {Array.from({length:7},(_,i)=><mesh key={i} position={[-8+i*2.65,2.5,4.05]}><boxGeometry args={[1.3,5,0.15]}/><meshStandardMaterial color="#293e4a" metalness={0.3}/></mesh>)}
    </group>
  </group>;
}

export function GameScene() {
  return <Canvas shadows camera={{ position: [0,3,9], fov: 65 }} dpr={[1,1.6]}>
    <color attach="background" args={["#9eafbb"]}/>
    <fog attach="fog" args={["#aab8bd", 38, 115]}/>
    <ambientLight intensity={0.8}/>
    <directionalLight castShadow position={[15,24,10]} intensity={2.1} shadow-mapSize={[1024,1024]}/>
    <Sky sunPosition={[80,25,80]} turbidity={7} rayleigh={1.3}/>
    <Environment preset="city"/>
    <Physics gravity={[0,-9.81,0]}>
      <Road/>
      <Buildings/>
      <Sedan/>
      <RigidBody type="fixed" colliders={false}><CuboidCollider args={[21,0.2,55]} position={[0,-0.35,0]}/></RigidBody>
    </Physics>
    <ContactShadows position={[0,0.01,0]} opacity={0.35} scale={40} blur={2}/>
  </Canvas>;
}