import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { easing } from "maath";

const ProjectIsland = ({ project, position }) => {
  const ref = useRef();

  useFrame(() => {
    if (!ref.current) return;

    // posición del carrito global
    const cart = window.CART_POSITION;
    if (!cart) return;

    const dx = cart.x - position[0];
    const dz = cart.z - position[2];
    const dist = Math.sqrt(dx * dx + dz * dz);

    const isNear = dist < 1.8;

    // highlight
    // Animación suave al acercarse
    easing.damp3(
    ref.current.scale,
    isNear ? [1.18, 1.18, 1.18] : [1, 1, 1],
    0.15, 
    0.02
    );

    easing.dampC(
    ref.current.material.color,
    isNear ? "#ffca7a" : "#e5641e",
    0.2,
    0.02
    );

  });

  return (
    <mesh
      ref={ref}
      position={position}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[2, 0.6, 2]} />
      <meshStandardMaterial color="#e5641e" />
    </mesh>
  );
};

export default ProjectIsland;
