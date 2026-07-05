function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6">
      <h1 className="text-2xl font-bold text-cyan-400">
        TN.dev
      </h1>

    <ul className="flex gap-8 text-slate-300">
  <li>
    <a href="#about" className="hover:text-cyan-400">
      About
    </a>
  </li>

  <li>
    <a href="#skills" className="hover:text-cyan-400">
      Skills
    </a>
  </li>

  <li>
    <a href="#projects" className="hover:text-cyan-400">
      Projects
    </a>
  </li>

  <li>
    <a href="#contact" className="hover:text-cyan-400">
      Contact
    </a>
  </li>
</ul>
    </nav>
  );
}

export default Navbar;