import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import "./PrimeRobot.css";

const MODEL_PATH =
  "/models/prime/Optimus%20Prime%20TLK%20Final%20Version.glb";

const TEXTURE_PATH =
  "/models/prime/ch_optimusprime_sk_skin03_nemesisout.jpg";

const CUT_HEIGHT = 7.2;

function OptimusModel() {
  const { scene } = useGLTF(MODEL_PATH);
  const robotRef = useRef();

  const texture = useLoader(THREE.TextureLoader, TEXTURE_PATH);

  const model = useMemo(() => {
    const clonedScene = scene.clone(true);

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.flipY = false;
    texture.anisotropy = 16;
    texture.needsUpdate = true;

    const clippingPlane = new THREE.Plane(
      new THREE.Vector3(0, 1, 0),
      -CUT_HEIGHT
    );

    clonedScene.traverse((object) => {
      if (object.name === "Plane") {
        object.visible = false;
      }

      if (!object.isMesh) return;

      object.castShadow = true;
      object.receiveShadow = true;

      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      const updatedMaterials = materials.map((original) => {
        const material = original.clone();

        material.map = texture;
        material.vertexColors = false;

        material.color.set("#ffffff");

        material.metalness = 0.55;
        material.roughness = 0.38;

        material.clippingPlanes = [clippingPlane];
        material.clipShadows = true;

        material.needsUpdate = true;

        return material;
      });

      object.material = Array.isArray(object.material)
        ? updatedMaterials
        : updatedMaterials[0];
    });

    return clonedScene;
  }, [scene, texture]);

  useFrame(() => {
  const time = performance.now() / 1000;

  if (robotRef.current) {
    robotRef.current.rotation.y =
      Math.sin(time * 0.45) * 0.07;

    robotRef.current.position.y =
      Math.sin(time * 1.2) * 0.035;
  }
  });

  return (
    <group ref={robotRef}>
      <primitive object={model} />
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.65} />

      <directionalLight
        position={[5, 8, 8]}
        intensity={1.5}
      />

      <directionalLight
        position={[-6, 5, -3]}
        intensity={1.3}
        color="#176BFF"
      />

      <pointLight
        position={[0, 8, 5]}
        intensity={1}
        color="#00CFFF"
      />

      <Environment preset="studio" intensity={0.8} />

      <OptimusModel />
    </>
  );
}

export default function PrimeRobot() {
  return (
    <div className="prime-robot">
      <Canvas
        camera={{
          position: [0, 9, 14],
          fov: 38,
        }}
        onCreated={({ camera, gl }) => {
          camera.lookAt(0, 8, 0);
          gl.localClippingEnabled = true;
        }}
        gl={{
          alpha: true,
          antialias: true,
        }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_PATH);