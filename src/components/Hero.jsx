import Avatar from "./Avatar";
function Hero() {
  return (
    
    <section
  id="home"
  className="max-w-6xl mx-auto min-h-[85vh] flex items-center px-8"
>

      <div className="max-w-3xl">

        <p className="text-cyan-400 font-semibold tracking-widest uppercase">
          <Avatar />
          Welcome to my portfolio
        </p>

        <h1 className="text-6xl font-extrabold leading-tight mt-4">
          Hi, I'm <span className="text-cyan-400">Terence</span>.
        </h1>

        <h2 className="text-4xl text-slate-300 mt-3">
          Frontend Developer &
          <span className="text-white"> Future Full-Stack Engineer</span>
        </h2>

        <p className="text-slate-400 mt-8 text-lg leading-8 max-w-2xl">
          I build modern web applications using React while continuously
          improving my software development skills. I'm also passionate about AI,
          content creation, and creating digital experiences that people enjoy
          using.
        </p>

        <div className="flex gap-5 mt-10">
          <button className="bg-cyan-500 hover:bg-cyan-600 px-7 py-3 rounded-xl font-semibold transition">
            View Projects
          </button>

          <button className="border border-cyan-500 px-7 py-3 rounded-xl hover:bg-cyan-500 hover:text-white transition">
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;