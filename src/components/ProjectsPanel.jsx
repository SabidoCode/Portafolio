const ProjectsPanel = ({ projects }) => {
  return (
    <aside className="projects-panel">
      {/* SOBRE MÍ */}
      <div className="project-card" style={{ marginBottom: "1.2rem" }}>
        <h2 style={{ marginBottom: "0.4rem" }}>Sobre mí</h2>
        <p style={{ fontSize: "0.85rem", lineHeight: 1.5 }}>
          Soy <strong>[Fernando Adriano Sabido Quijano]</strong>, estudiante de Ingeniería en Tecnologías de Software
          me he enfocado en desarrollo web y sistemas embebidos. Me gusta crear proyectos interactivos,
          limpios y bien documentados, que puedan usarse en la vida real.
        </p>
        <p
          style={{
            fontSize: "0.8rem",
            marginTop: "0.6rem",
            opacity: 0.85,
          }}
        >
          He trabajado con React, JavaScript, Python, bases de datos y hardware como ESP8266
          y Raspberry Pi. Busco una oportunidad donde pueda seguir aprendiendo mientras aporto
          soluciones creativas y responsables.
        </p>
      </div>

      {/* LISTA DE PROYECTOS */}
      <h3 style={{ marginBottom: "0.6rem", fontSize: "1rem" }}>Proyectos del portafolio</h3>

      {projects.map((p) => (
        <div key={p.id} className="project-card">
          <h4 style={{ marginBottom: "0.2rem" }}>{p.title}</h4>
          <p style={{ fontSize: "0.85rem" }}>{p.description}</p>

          <p style={{ opacity: 0.8, fontSize: "0.75rem", marginTop: "0.3rem" }}>
            {p.tech.join(" · ")}
          </p>

          <div className="project-links" style={{ marginTop: "0.4rem" }}>
            {p.githubUrl && (
              <a href={p.githubUrl} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
            {p.demoUrl && (
              <a href={p.demoUrl} target="_blank" rel="noreferrer">
                Demo
              </a>
            )}
          </div>
        </div>
      ))}
    </aside>
  );
};

export default ProjectsPanel;
