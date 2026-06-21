// Hero section: heading on the left, a simple robot illustration on the
// right. On mobile the two columns stack on top of each other.
function Hero() {
  return (
    <section className="bg-blue-50">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 grid md:grid-cols-2 gap-8 items-center">
        {/* Left column: text content */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            AI &amp; Robotics Summer Workshop
          </h1>
          <p className="mt-4 text-gray-600 text-base md:text-lg">
            A 4-week online workshop for kids aged 8 to 14. Students learn the
            basics of artificial intelligence and robotics through fun,
            hands-on activities and small coding projects.
          </p>

          <a
            href="#register"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-md text-sm font-medium shadow-sm hover:bg-blue-700"
          >
            Enroll Now
          </a>
        </div>

        {/* Right column: a simple robot drawn with SVG shapes */}
        <div className="flex justify-center">
          <RobotIllustration />
        </div>
      </div>
    </section>
  );
}

// A basic robot illustration made from simple SVG shapes.
function RobotIllustration() {
  return (
    <svg
      width="240"
      height="240"
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* antenna */}
      <line x1="120" y1="40" x2="120" y2="60" stroke="#2563eb" strokeWidth="4" />
      <circle cx="120" cy="36" r="6" fill="#2563eb" />

      {/* head */}
      <rect x="80" y="60" width="80" height="60" rx="8" fill="#bfdbfe" stroke="#2563eb" strokeWidth="3" />
      {/* eyes */}
      <circle cx="105" cy="90" r="8" fill="#2563eb" />
      <circle cx="135" cy="90" r="8" fill="#2563eb" />
      {/* mouth */}
      <rect x="100" y="105" width="40" height="6" rx="3" fill="#2563eb" />

      {/* body */}
      <rect x="70" y="128" width="100" height="70" rx="8" fill="#ffffff" stroke="#2563eb" strokeWidth="3" />
      <rect x="92" y="148" width="56" height="30" rx="4" fill="#eff6ff" stroke="#93c5fd" strokeWidth="2" />

      {/* arms */}
      <rect x="50" y="135" width="16" height="50" rx="6" fill="#bfdbfe" stroke="#2563eb" strokeWidth="3" />
      <rect x="174" y="135" width="16" height="50" rx="6" fill="#bfdbfe" stroke="#2563eb" strokeWidth="3" />
    </svg>
  );
}

export default Hero;
