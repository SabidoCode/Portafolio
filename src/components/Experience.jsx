import React, { useRef, useState, useEffect } from "react";
import { Float, Sky, Cloud } from "@react-three/drei";
import ProjectIsland from "./ProjectIsland";
import PlayerCart from "./PlayerCart";
import { useFrame } from "@react-three/fiber";

const Experience = ({ projects, setNearProject }) => {
  const lakeRef = useRef();
  const [hoverProject, setHoverProject] = useState(null);

  // Registrar posiciones de proyectos
  window.PROJECT_POSITIONS = projects.map((p, i) => ({
    id: p.id,
    project: p,
    position: [
      -4 + (i % 3) * 4,
      0.4,
      3 - Math.floor(i / 3) * 4,
    ],
  }));

  // === INTERACCIÓN CON TECLA E ===
  useEffect(() => {
    const handler = (e) => {
      if (e.code === "KeyE" && window.CLOSEST_ISLAND) {
        window.open(window.CLOSEST_ISLAND.project.githubUrl, "_blank");
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // === ANIMACIÓN DEL LAGO — Estilo OverCooked ===
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!lakeRef.current) return;

    // ondulación suave vertical
    lakeRef.current.position.y = 0.01 + Math.sin(t * 1.2) * 0.03;

    // shimmer azul mínimo
    lakeRef.current.material.color.offsetHSL(
      0,
      0,
      Math.sin(t * 0.6) * 0.015
    );

    // leve rotación para dar vida
    lakeRef.current.rotation.z = Math.sin(t * 0.2) * 0.03;
  });

  return (
    <group>
      {/* CIELO BONITO */}
      <Sky sunPosition={[10, 20, 10]} turbidity={8} />

      {/* NUBES FLOtANDO */}
      <Cloud
        position={[2, 8, -4]}
        scale={2}
        speed={0.3}
        opacity={0.4}
      />
      <Cloud
        position={[-6, 7, 3]}
        scale={1.7}
        speed={0.25}
        opacity={0.45}
      />

      {/* LUZ AMBIENTAL */}
      <ambientLight intensity={0.6} />

      {/* LUZ PRINCIPAL */}
      <directionalLight
        position={[6, 12, 6]}
        intensity={1.2}
        castShadow
      />

      {/* TERRENO */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 22]} />
        <meshStandardMaterial color="#8cd47e" />
      </mesh>

      {/* LAGO ANIMADO estilo OverCooked */}
      <mesh
        ref={lakeRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[6, 0.01, -5]}
        receiveShadow
      >
        {/* más subdivisiones para ondulación suave */}
        <circleGeometry args={[3, 64]} />
        <meshStandardMaterial
          color="#7fd7ff"
          metalness={0.1}
          roughness={0.3}
          emissive="#5ec8ff"
          emissiveIntensity={0.05}
        />
      </mesh>

      {/* ÁRBOLES LOW POLY */}
      {[
        [-8, -6],
        [-6, 5],
        [7, 6],
        [8, -2],
        [2, -7],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[0.15, 0.25, 1.2, 8]} />
            <meshStandardMaterial color="#8d5524" />
          </mesh>
          <mesh position={[0, 1.4, 0]}>
            <sphereGeometry args={[0.7, 16, 16]} />
            <meshStandardMaterial color="#2e7d32" />
          </mesh>
        </group>
      ))}

      {/* ISLAS DE PROYECTOS */}
      <Float floatIntensity={0.6} speed={2}>
        {window.PROJECT_POSITIONS.map((proj) => (
          <ProjectIsland
            key={proj.id}
            project={proj.project}
            position={proj.position}
          />
        ))}
      </Float>

      {/* CARRITO */}
      <PlayerCart setNearProject={setNearProject} />

    </group>
  );
};

export default Experience;
