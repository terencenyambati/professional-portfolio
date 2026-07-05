const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "Node.js (Learning)",
  "Python (Learning)",
];

function Skills() {
  return (
    <section
  id="skills"
  className="max-w-6xl mx-auto px-8 py-24"
>
  
      <h2 className="text-4xl font-bold mb-10">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center hover:border-cyan-400 transition"
          >
            <h3 className="font-semibold text-lg">
              {skill}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;