import React, { useState } from "react";
import { Phone, MapPin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import api from '../utils/api'; // NEW: Import API service

const services = [
  "Solar Installation",
  "Water & Waste-water Management",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    service: ""
  });
  
  // NEW: Add loading, success, and error states
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    // Clear error when user types
    if (error) setError('');
    if (success) setSuccess(false);
  };

  // MODIFIED: Submit to Railway backend instead of alert
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess(false);

    try {
      // Call Railway backend API
      await api.submitContact({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.city, // Map city to company field
        subject: form.service,
        message: `Service requested: ${form.service} in ${form.city}`
      });

      // Success - show message and reset form
      setSuccess(true);
      setForm({
        name: "",
        phone: "",
        email: "",
        city: "",
        service: ""
      });

      // Hide success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      // Show error message
      setError(err.message || 'Failed to submit form. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // ALL YOUR ORIGINAL JSX/STYLING BELOW - WITH SUCCESS/ERROR MESSAGES ADDED
  return (
    <section id="contact-us" className="bg-white pt-4 pb-4 sm:pt-8 sm:pb-8 lg:py-20 overflow-visible">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">

        <div className="text-center mb-0 sm:mb-4 lg:mb-12 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
            Contact Us
          </h2>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="bg-gray-50 p-4 sm:p-6 lg:p-8 rounded-lg animate-fade-in-right overflow-visible">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" autoComplete="off">
              
              {/* NEW: Success Message */}
              {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md">
                  Thank you for contacting us! We'll get back to you soon.
                </div>
              )}

              {/* NEW: Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                  {error}
                </div>
              )}

              <input
                type="text"
                name="name"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
              />
              <input
                type="tel"
                name="phone"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />
              <input
                type="text"
                name="city"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
              />
              
              <div className="relative">
                <select
                  name="service"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white text-sm sm:text-base appearance-none pr-8 sm:pr-10"
                  value={form.service}
                  onChange={handleChange}
                >
                  <option value="">Choose Service</option>
                  {services.map((svc) => (
                    <option key={svc} value={svc}>{svc}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-4 pointer-events-none">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              
              {/* MODIFIED: Add loading state to button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors animate-fade-up disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </div>
                ) : (
                  'Submit'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
