function Navbar() {
  return (
    <nav className="w-full bg-pink-50 shadow p-4 fixed top-0 left-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold text-pink-700">Falis Portfolio</h1>
        <ul className="flex space-x-6">
          <li><a href="#hero" className="hover:text-pink-500">Home</a></li>
          <li><a href="#projects" className="hover:text-pink-500">Projects</a></li>
          <li><a href="#about" className="hover:text-pink-500">About</a></li>
          <li><a href="#contact" className="hover:text-pink-500">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
