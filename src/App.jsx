import React from "react";

const products = [
  {
    name: "BPC-157 (10mg)",
    price: "Rp 1.4M",
    desc: "Commonly studied for recovery and tissue pathways.",
  },
  {
    name: "TB-500 (10mg)",
    price: "Rp 1.9M",
    desc: "Researched for inflammation and systemic repair support.",
  },
  {
    name: "BPC-157 + TB-500",
    price: "Rp 2.1M",
    desc: "Combination often explored in recovery-focused protocols.",
  },
  {
    name: "Retatrutide (10mg)",
    price: "Rp 3.5M",
    desc: "Advanced peptide being studied for metabolic pathways.",
  },
];

const whatsappLink =
  "https://wa.me/971543841937?text=Hi%20I%20want%20to%20ask%20about%20peptides";

export default function App() {
  return (
    <div className="bg-black text-white font-sans">
      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Peptides in Bali — Without the Guesswork
        </h1>
        <p className="text-gray-400 max-w-xl mb-8">
          Carefully sourced. Batch-reviewed. Direct support via WhatsApp.
        </p>
        <a
          href={whatsappLink}
          className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:opacity-80"
        >
          Message on WhatsApp
        </a>
      </section>

      {/* TRUST */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-6">Why Choose Us</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-10">
          We don’t flood you with options. We only offer a small number of
          compounds that meet our internal quality review standards.
        </p>

        <div className="grid md:grid-cols-4 gap-6">
          <div>✔ Verified-grade sourcing</div>
          <div>✔ Batch-level review</div>
          <div>✔ Discreet Bali delivery</div>
          <div>✔ Direct WhatsApp support</div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-20 px-6">
        <h2 className="text-3xl text-center font-semibold mb-12">
          Available Compounds
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((p, index) => (
            <div
              key={index}
              className="border border-gray-800 p-6 rounded-xl hover:border-gray-500 transition"
            >
              <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
              <p className="text-gray-400 mb-4">{p.desc}</p>
              <p className="text-lg font-bold mb-4">{p.price}</p>
              <a
                href={whatsappLink}
                className="bg-white text-black px-4 py-2 rounded-full text-sm"
              >
                Ask on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST / VERIFICATION */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-6">
          Built Around Transparency
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Batch-specific information can be shared privately. We focus on
          sourcing consistency and avoiding low-quality or misrepresented
          products.
        </p>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 text-center px-6">
        <h2 className="text-3xl font-semibold mb-6">
          Ready to Get Started?
        </h2>
        <a
          href={whatsappLink}
          className="bg-white text-black px-8 py-4 rounded-full font-semibold"
        >
          Chat on WhatsApp
        </a>
      </section>

      {/* DISCLAIMER */}
      <section className="py-10 text-center text-gray-500 text-sm px-6">
        Products are intended for research purposes only. Not for human use.
      </section>
    </div>
  );
}