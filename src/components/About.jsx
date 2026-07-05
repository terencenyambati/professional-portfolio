function About() {
  return (
    <section
  id="about"
  className="max-w-6xl mx-auto px-8 py-24"
>

      <h2 className="text-4xl font-bold text-white mb-10">
        About Me
      </h2>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <p className="text-slate-300 leading-8 text-lg">
          I'm a passionate developer who enjoys building modern web
          applications and continuously learning new technologies.
          My current focus is React, JavaScript, and frontend development,
          while working toward becoming a full-stack software engineer.
        </p>

        <p className="text-slate-300 leading-8 text-lg mt-6">
          Beyond coding, I enjoy creating digital content, exploring AI
          tools, and building projects that solve real-world problems.
          I believe in learning by building, and every project teaches me
          something new.
        </p>
      </div>
    </section>
  );
}

export default About;