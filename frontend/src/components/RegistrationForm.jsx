import { useState } from "react";

// Registration form with basic validation.
function RegistrationForm() {
  // Holds the current values typed by the user.
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  // Holds error messages for each field.
  const [errors, setErrors] = useState({});

  // Message shown after a successful submission.
  const [successMessage, setSuccessMessage] = useState("");

  // Updates a field as the user types and clears the success message.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setSuccessMessage("");
  };

  // Checks the fields and returns an object of errors.
  const validate = () => {
    const newErrors = {};

    // Name is required.
    if (!form.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    // Email is required and must look like an email.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailPattern.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Phone is required and must be exactly 10 digits.
    const phoneDigits = form.phone.trim();
    if (!phoneDigits) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\d{10}$/.test(phoneDigits)) {
      newErrors.phone = "Phone number must contain exactly 10 digits.";
    }

    return newErrors;
  };

  // Runs when the form is submitted.
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    // Stop if there are any validation errors.
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Send the data to the backend.
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessMessage(data.message || "Registration successful");
        setForm({ name: "", email: "", phone: "" }); // clear the form
      } else {
        setSuccessMessage("");
        setErrors({ form: data.message || "Something went wrong." });
      }
    } catch (err) {
      // This happens if the backend server is not running.
      setErrors({ form: "Could not reach the server. Please try again." });
    }
  };

  return (
    <section id="register" className="bg-blue-50">
      <div className="max-w-md mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900">Register Now</h2>
        <p className="mt-2 text-gray-600">
          Fill in your details and we will get in touch with you.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500"
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
            )}
          </div>

          {/* General form error (e.g. server not reachable) */}
          {errors.form && (
            <p className="text-sm text-red-600">{errors.form}</p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md text-sm font-medium shadow-sm hover:bg-blue-700"
          >
            Submit
          </button>
        </form>

        {/* Success message shown below the form */}
        {successMessage && (
          <p className="mt-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-3 py-2">
            {successMessage}
          </p>
        )}
      </div>
    </section>
  );
}

export default RegistrationForm;
