import { useState } from "react";

// FAQ list. Each item has a question and an answer.
const faqs = [
  {
    question: "Do students need prior coding experience?",
    answer:
      "No. The workshop starts from the basics, so beginners are welcome. We introduce concepts step by step.",
  },
  {
    question: "Are recordings provided?",
    answer:
      "Yes. Every session is recorded and shared, so students can rewatch the classes if they miss one.",
  },
  {
    question: "Will students receive a certificate?",
    answer:
      "Yes. Students who complete the workshop receive a certificate of participation.",
  },
];

function FAQ() {
  // openIndex stores which question is currently open. null means all closed.
  const [openIndex, setOpenIndex] = useState(null);

  // Toggle a question: open it if closed, close it if already open.
  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="max-w-3xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold text-gray-900">
        Frequently Asked Questions
      </h2>

      <div className="mt-6 space-y-3">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-md overflow-hidden"
          >
            {/* Question row - clicking it toggles the answer */}
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center text-left px-4 py-3 hover:bg-gray-50"
            >
              <span className="font-medium text-gray-800">{faq.question}</span>
              <span className="text-blue-600 text-xl">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {/* Answer - only shown when this item is open */}
            {openIndex === index && (
              <div className="px-4 pb-4 text-gray-600">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
