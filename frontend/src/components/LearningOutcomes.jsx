// What students will learn, shown as a simple bullet list.
const outcomes = [
  "Understand AI fundamentals",
  "Learn basic robotics concepts",
  "Improve logical thinking",
  "Create simple coding projects",
  "Build confidence through hands-on activities",
];

function LearningOutcomes() {
  return (
    <section id="outcomes" className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900">Learning Outcomes</h2>
        <p className="mt-2 text-gray-600">
          By the end of the workshop, students will be able to:
        </p>

        <ul className="mt-6 space-y-3">
          {outcomes.map((point) => (
            <li key={point} className="flex items-start gap-3">
              {/* small blue check mark */}
              <span className="mt-1 text-blue-600">✓</span>
              <span className="text-gray-700">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default LearningOutcomes;
