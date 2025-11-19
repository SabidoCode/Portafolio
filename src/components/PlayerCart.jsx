import React, { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";

const PlayerCart = ({ position = [0, 0.4, 0], setNearProject }) => {
  const cartRef = useRef();
  const keys = useRef({});
  const speed = 0.12;

  useEffect(() => {
    const handleKeyDown = (e) => {
      keys.current[e.code] = true;
    };
    const handleKeyUp = (e) => {
      keys.current[e.code] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame(() => {
    if (!cartRef.current) return;

    const cart = cartRef.current;

    let moveX = 0;
    let moveZ = 0;

    // Movimiento básico
    if (keys.current["ArrowUp"] || keys.current["KeyW"]) moveZ -= speed;
    if (keys.current["ArrowDown"] || keys.current["KeyS"]) moveZ += speed;
    if (keys.current["ArrowLeft"] || keys.current["KeyA"]) moveX -= speed;
    if (keys.current["ArrowRight"] || keys.current["KeyD"]) moveX += speed;

    // Aplicar movimiento
    cart.position.x += moveX;
    cart.position.z += moveZ;

    // Rotación suave hacia la dirección de movimiento
    if (moveX !== 0 || moveZ !== 0) {
      const targetAngle = Math.atan2(moveX, moveZ);
      const current = cart.rotation.y;
      cart.rotation.y = current + (targetAngle - current) * 0.25; // suavizado
    }

    // Límites del terreno (para que no se salga)
    const limit = 10.5;
    cart.position.x = Math.max(-limit, Math.min(limit, cart.position.x));
    cart.position.z = Math.max(-limit, Math.min(limit, cart.position.z));

    // Guardar posición global del carrito (para las islas)
    window.CART_POSITION = {
      x: cart.position.x,
      z: cart.position.z,
    };

    // Buscar isla/proyecto más cercano
    const cartPos = cart.position;
    let nearest = null;
    let minDistance = 1.8;

    if (window.PROJECT_POSITIONS) {
      window.PROJECT_POSITIONS.forEach((proj) => {
        const dx = cartPos.x - proj.position[0];
        const dz = cartPos.z - proj.position[2];
        const dist = Math.sqrt(dx * dx + dz * dz);

        if (dist < minDistance) {
          nearest = proj;
          minDistance = dist;
        }
      });
    }

    // Actualizar estado React para HUD (en App)
    setNearProject(nearest);

    // Guardar el más cercano para la tecla E (en Experience)
    if (nearest) {
      window.CLOSEST_ISLAND = nearest;
    } else {
      window.CLOSEST_ISLAND = null;
    }
  });

  return (
    <group ref={cartRef} position={position}>
      {/* base del carrito */}
      <mesh castShadow>
        <boxGeometry args={[0.9, 0.4, 1.2]} />
        <meshStandardMaterial color="#ff7043" />
      </mesh>

      {/* cabina */}
      <mesh position={[0, 0.45, -0.1]} castShadow>
        <boxGeometry args={[0.7, 0.5, 0.6]} />
        <meshStandardMaterial color="#ffe082" />
      </mesh>

      {/* ruedas */}
      {[-0.4, 0.4].map((x) =>
        [-0.45, 0.45].map((z, i) => (
          <mesh
            key={`${x}-${z}-${i}`}
            position={[x, -0.25, z]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.18, 0.18, 0.2, 12]} />
            <meshStandardMaterial color="#263238" />
          </mesh>
        ))
      )}
    </group>
  );
};

export default PlayerCart;
