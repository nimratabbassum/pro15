// src/app/page.tsx

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-800">Pricing Plans</h1>
        <p className="mt-4 text-lg text-gray-600">
          Ye Next.js + Tailwind CSS ka 11th design hai. Isme pricing section aur call-to-action hai.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Plan 1 */}
        <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transition text-center">
          <h2 className="text-2xl font-bold mb-4">Basic</h2>
          <p className="text-gray-600 mb-6">Shuruat ke liye simple features</p>
          <p className="text-4xl font-extrabold text-blue-600 mb-6">$9<span className="text-lg">/mo</span></p>
          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ 1 Website</li>
            <li>✔ Basic Support</li>
            <li>✔ Free SSL</li>
          </ul>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>

        {/* Plan 2 */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-blue-600 text-center">
          <h2 className="text-2xl font-bold mb-4">Pro</h2>
          <p className="text-gray-600 mb-6">Professional users ke liye</p>
          <p className="text-4xl font-extrabold text-blue-600 mb-6">$29<span className="text-lg">/mo</span></p>
          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ 5 Websites</li>
            <li>✔ Priority Support</li>
            <li>✔ Free SSL</li>
            <li>✔ Analytics</li>
          </ul>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Choose Pro
          </button>
        </div>

        {/* Plan 3 */}
        <div className="bg-white p-8 rounded-2xl shadow hover:scale-105 transition text-center">
          <h2 className="text-2xl font-bold mb-4">Enterprise</h2>
          <p className="text-gray-600 mb-6">Bari teams ke liye</p>
          <p className="text-4xl font-extrabold text-blue-600 mb-6">$99<span className="text-lg">/mo</span></p>
          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Unlimited Websites</li>
            <li>✔ 24/7 Premium Support</li>
            <li>✔ Custom Solutions</li>
          </ul>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Contact Sales
          </button>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Ready to get started?
        </h2>
        <p className="text-gray-600 mb-6">
          Apne liye best plan choose karein aur shuru karein 🚀
        </p>
        <button className="px-8 py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
          Start Free Trial
        </button>
      </div>
    </main>
  );
};

export default Home;
