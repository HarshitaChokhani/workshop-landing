// Simple top navigation bar.
function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <span className="text-lg font-semibold text-blue-700">
          AI &amp; Robotics Workshop
        </span>

        {/* Simple nav links. They scroll to the matching section ids. */}
        <nav className="hidden sm:flex gap-6 text-sm text-gray-600">
          <a href="#details" className="hover:text-blue-700">
            Details
          </a>
          <a href="#outcomes" className="hover:text-blue-700">
            Outcomes
          </a>
          <a href="#faq" className="hover:text-blue-700">
            FAQ
          </a>
          <a href="#register" className="hover:text-blue-700">
            Register
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
