// Workshop details shown as a simple grid of cards.
// The data is kept in an array and mapped to cards so it is easy to edit.
const details = [
  { label: "Age Group", value: "8 – 14 Years" },
  { label: "Duration", value: "4 Weeks" },
  { label: "Mode", value: "Online" },
  { label: "Fee", value: "₹2,999" },
  { label: "Start Date", value: "15 July 2026" },
];

function WorkshopDetails() {
  return (
    <section id="details" className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold text-gray-900">Workshop Details</h2>
      <p className="mt-2 text-gray-600">
        Everything you need to know at a glance.
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {details.map((item) => (
          <div
            key={item.label}
            className="border border-gray-200 rounded-md p-4 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WorkshopDetails;
