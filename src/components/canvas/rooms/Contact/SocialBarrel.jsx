import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture, Text } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import '../../shaders/RevealMaterial';
import { isTouchDevice } from '../../../../utils/deviceDetect';

// Reusable Vector3 to avoid allocations in useFrame
const _tempScale = new THREE.Vector3();

const SocialBarrel = ({ position, rotation = [0, 0, 0], texturePath, label, onClick, scale = [2.12, 2.3], paintOnBeforeCompile, paintUniforms }) => {
    const meshRef = useRef();
    const materialRef = useRef();
    const paintedRef = useRef();
    const hideDelayRef = useRef();

    // Load texture based on prop. 
    const texture = useTexture(texturePath);
    // Determine the painted texture path from the base texture path
    const isTouch = isTouchDevice();
    const paintedTexturePath = isTouch ? texturePath : texturePath.replace('.png', '_painted.png').replace('.webp', '_painted.webp');
    const texturePainted = useTexture(paintedTexturePath);
    const textRef = useRef();

    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (meshRef.current) {
            const time = state.clock.getElapsedTime();

            // Synced with sea waves (speed ~0.8, amp ~0.15)
            // Added random phase offset based on x position to prevent them continuously bobbing in perfect unison
            const phaseOffset = position[0] * 0.5;
            meshRef.current.position.y = position[1] + Math.sin(time * 0.8 + phaseOffset) * 0.15;

            // Horizontal drift (gentle left/right)
            meshRef.current.position.x = position[0] + Math.sin(time * 0.4 + phaseOffset) * 0.2;

            // Gentle rotation drift
            meshRef.current.rotation.z = rotation[2] + Math.sin(time * 0.6 + phaseOffset) * 0.05;

            // Hover scale: enlarge smoothly to 1.15 when cursor is over barrel
            const targetScale = hovered ? 1.15 : 1.0;
            meshRef.current.scale.lerp(_tempScale.set(targetScale, targetScale, 1), 0.1);

            // Paint Transition for Text
            if (paintUniforms && textRef.current) {
                const localPos = meshRef.current.position;
                const revealDir = new THREE.Vector3(1.0, 0.0, -0.1).normalize();
                
                const pStartDist = -5.0;
                const pEndDist = 55.0;
                const pTargetDist = THREE.MathUtils.lerp(pStartDist, pEndDist, paintUniforms.uPaintProgress.value);
                const pDistFromPlane = pTargetDist - localPos.dot(revealDir);
                
                textRef.current.fillOpacity = THREE.MathUtils.clamp(pDistFromPlane, 0, 1);
            }
        }
    });

    const handlePointerOver = (e) => {
        if (e) e.stopPropagation();
        console.log(`[SocialBarrel Debug] onPointerOver -> ${label} at position [${position.join(', ')}]`);
        if (isTouch) return;
        document.body.style.cursor = 'pointer';
        setHovered(true);

        // Animate brush reveal shader
        if (materialRef.current) {
            gsap.to(materialRef.current, {
                uProgress: 1.0,
                duration: 0.8,
                ease: 'power2.out',
                overwrite: true
            });
        }

        // Animate painted layer opacity smoothly from 0 to 1
        if (paintedRef.current && paintedRef.current.material) {
            if (hideDelayRef.current) hideDelayRef.current.kill();
            gsap.to(paintedRef.current.material, {
                opacity: 1.0,
                duration: 0.4,
                ease: 'power2.out',
                overwrite: true
            });
        }
    };

    const handlePointerOut = (e) => {
        if (e) e.stopPropagation();
        console.log(`[SocialBarrel Debug] onPointerOut -> ${label} at position [${position.join(', ')}]`);
        if (isTouch) return;
        document.body.style.cursor = 'auto';
        setHovered(false);

        // Reverse brush reveal shader
        if (materialRef.current) {
            gsap.to(materialRef.current, {
                uProgress: 0.0,
                duration: 0.5,
                ease: 'power2.out',
                overwrite: true
            });
        }

        // Fade out painted layer opacity from 1 to 0
        if (paintedRef.current && paintedRef.current.material) {
            gsap.to(paintedRef.current.material, {
                opacity: 0.0,
                duration: 0.5,
                ease: 'power2.out',
                overwrite: true
            });
        }
    };

    return (
        <group
            ref={meshRef}
            position={position}
            rotation={rotation}
        >
            {/* Painted Layer (Behind) - starts transparent (opacity: 0) and fades in smoothly on hover */}
            <mesh ref={paintedRef} position={[0, 0, -0.001]} visible={true} raycast={() => null}>
                <planeGeometry args={scale} />
                <meshBasicMaterial color="#fcf3c6"
                    map={texturePainted}
                    transparent={true}
                    opacity={0.0}
                    alphaTest={0.01}
                    side={THREE.DoubleSide}
                    onBeforeCompile={paintOnBeforeCompile}
                    needsUpdate={!!paintOnBeforeCompile}
                />
            </mesh>

            {/* Sketch overlay (Front) - brush-stroke discard reveals painted color beneath */}
            <mesh
                position={[0, 0, 0]}
                onClick={(e) => {
                    e.stopPropagation();
                    console.log(`[SocialBarrel Debug] onClick -> ${label} at position [${position.join(', ')}]`);
                    onClick && onClick();
                }}
                onPointerOver={handlePointerOver}
                onPointerOut={handlePointerOut}
            >
                <planeGeometry args={scale} />
                <revealMaterial color="#fcf3c6"
                    ref={materialRef}
                    map={texture}
                    transparent={true}
                    alphaTest={0.1}
                    side={THREE.DoubleSide}
                    uProgress={0.0}
                    paintUniforms={paintUniforms}
                    paintConfig={{dirX: 1.0, dirY: 0.0, dirZ: -0.1, startDist: -5.0, endDist: 55.0, noiseAxes: 'yz'}}
                />
            </mesh>

            {label && (
                <Text
                    ref={textRef}
                    raycast={() => null}
                    position={[0, scale[1] * 0.26, 0.05]} // Adjust Y position to hit the wooden board on top of the barrel
                    rotation={[0, 0, 0.03]} // Slight tilt to match a drawn wooden board
                    fontSize={scale[0] * 0.14}
                    font="/fonts/CabinSketch-Bold.ttf"
                    color="#111111"
                    fillOpacity={paintUniforms ? 0 : 1}
                    anchorX="center"
                    anchorY="middle"
                >
                    {label}
                </Text>
            )}
        </group>
    );
};

export default SocialBarrel;
