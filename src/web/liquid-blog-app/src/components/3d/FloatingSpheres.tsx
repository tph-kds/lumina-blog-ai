import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { SphereProps } from '../../types/three';


function AnimatedSphere({ position, color, speed = 1, distort = 0.4, scale = 1 }: SphereProps) {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state: any) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.4 * speed;
        }
    });

    return (
        <Float speed={speed} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={meshRef} position={position} scale={scale}>
                <sphereGeometry args={[1, 64, 64]} />
                <MeshDistortMaterial 
                    color={color} 
                    transparent 
                    opacity={0.5} 
                    roughness={0.1} 
                    metalness={0.8} 
                    attach="material" 
                    distort={distort} 
                    speed={2} 
                />
            </mesh>
        </Float>
    );

}

function LiquidBlog({ position, scale = 1} : { position: [number, number, number]; scale?: number }) {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state: any) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
            meshRef.current.rotation.z = state.clock.elapsedTime * 0.15;
        }
    });

    return (
        <Float speed={0.5} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={meshRef} position={position} scale={scale}>
                <torusKnotGeometry args={[1, 0.4, 128, 32]} />
                <MeshDistortMaterial 
                    color="#0ea5e9" 
                    transparent 
                    opacity={0.4} 
                    roughness={0.1} 
                    metalness={0.9} 
                    attach="material" 
                    distort={0.3} 
                    speed={2} 
                />
            </mesh>
        </Float>
    );
}


function Scene() {
    const spheres = useMemo(() => [
        { position: [-4, 2, -3] as [number, number, number], color: '#06b6d4', scale: 1.2, distort: 0.5 },
        { position: [4, -1, -4] as [number, number, number], color: '#0ea5e9', scale: 0.8, distort: 0.3 },
        { position: [2, 3, -5] as [number, number, number], color: '#22d3ee', scale: 1.5, distort: 0.4 },
        { position: [-3, -2, -6] as [number, number, number], color: '#0891b2', scale: 1, distort: 0.35 },
    ], []);

    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -5]} intensity={0.5} color="#06b6d4" />
            
            {spheres.map((props, index) => (
                <AnimatedSphere
                    key={index}
                    position={props.position}
                    color={props.color}
                    scale={props.scale}
                    distort={props.distort}
                    speed={0.5 + index * 2 + Math.random()}
                />
            ))}

            <LiquidBlog position={[0, 0, -8]} scale={2} />
        </>
    )
}


export default function FloatingSpheres() {
    return (
        <div className="fixed inset-0 -z-10 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 10], fov: 50 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
            >
                <Scene />
            </Canvas>
        </div>
    )
}