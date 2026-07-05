const projects = [
  {
    title: "Professional Portfolio",
    description:
      "A modern portfolio built with React and Tailwind CSS to showcase my skills and projects.",
    tech: "React • Tailwind CSS • Vite",
  },
  {
    title: "Kids YouTube Content Workflow",
    description:
      "A structured workflow for creating educational animated videos using AI-assisted tools.",
    tech: "AI Tools • Storytelling • Content Production",
  },
  {
    title: "Future Full-Stack Projects",
    description:
      "This section will grow as I build more applications throughout my learning journey.",
    tech: "Coming Soon",
  },
];

function Projects() {
  return (
    <section
  id="projects"
  className="max-w-6xl mx-auto px-8 py-24"
>
    
      <h2 className="text-4xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-400 transition"
          >
            <h3 className="text-2xl font-bold mb-3">{project.title}</h3>

            <p className="text-slate-400 mb-6">
              {project.description}
            </p>

            <span className="text-cyan-400 font-semibold">
              {project.tech}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;