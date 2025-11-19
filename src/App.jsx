import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Experience from "./components/Experience";
import ProjectsPanel from "./components/ProjectsPanel";
import projects from "./data/projects";
import "./App.css";

import { useState } from "react";

function App() {
  const [nearProject, setNearProject] = useState(null);

  return (
    <div className="app-root">
      {nearProject && (
        <div className="interact-msg">
          Presiona <strong>E</strong> para abrir {nearProject.project.title}
        </div>
      )}

      <div className="scene-container">
        <Canvas
          shadows
          camera={{ position: [6, 6, 10], fov: 45 }}
        >
          <color attach="background" args={["#e8f0f5"]} />  {/* Fondo claro estilo juego */}
          <Experience projects={projects} setNearProject={setNearProject} />
        </Canvas>
      </div>

      <ProjectsPanel projects={projects} />
    </div>
  );
}

export default App;
