import React from "react";

const products = [
  {
    name: "BPC-157 (10mg)",
    price: "Rp 1.4M",
    desc: "Studied for tissue recovery and repair pathways.",
  },
  {
    name: "TB-500 (10mg)",
    price: "Rp 1.9M",
    desc: "Explored for inflammation and systemic healing.",
  },
  {
    name: "BPC-157 + TB-500",
    price: "Rp 2.1M",
    desc: "Combination used in advanced recovery protocols.",
  },
  {
    name: "Retatrutide (10mg)",
    price: "Rp 3.5M",
    desc: "Next-gen peptide studied for metabolic pathways.",
  },
];

const whatsappLink =
  "https://wa.me/971543841937?text=Hi%20I%20want%20to%20ask%20about%20peptides";

export default function App() {
  return (
    <div className="min-h-[100dvh] bg-gradient-to-b from-black via-purple-950 to-black text-white font-sans overflow-hidden">
      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32 animate-fadeIn">
<div className="absolute w-[400px] h-[400px] bg-indigo-500/10 blur-3xl rounded-full bottom-0"></div>
        {/* Glow */}
        <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-3xl rounded-full top-10"></div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-white via-purple-300 to-indigo-400 bg-clip-text text-transparent">
          Verified Peptides in Bali
        </h1>

        <p className="text-gray-400 max-w-xl mb-8">
          Sourced with precision. Reviewed at batch level. Delivered discreetly.
        </p>

        <a
          href={whatsappLink}
          className="bg-white text-black px-8 py-3 rounded-full font-semibold shadow-lg shadow-white/20 hover:scale-105 transition"
        >
          Message on WhatsApp
        </a>
      </section>

      {/* TRUST BADGES */}
      <section className="py-16 text-center border-t border-white/10">
        <h2 className="text-2xl font-semibold mb-10 text-gray-300">
          Trusted Standards
        </h2>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <div className="bg-white/5 px-4 py-2 rounded-full border border-white/10">✔ Batch Verified</div>
          <div className="bg-white/5 px-4 py-2 rounded-full border border-white/10">✔ Lab Tested</div>
          <div className="bg-white/5 px-4 py-2 rounded-full border border-white/10">✔ Discreet Delivery</div>
          <div className="bg-white/5 px-4 py-2 rounded-full border border-white/10">✔ WhatsApp Support</div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-20 px-6 border-t border-white/10">
        <h2 className="text-3xl text-center font-semibold mb-12">
          Available Compounds
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((p, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-xl hover:border-white/30 hover:scale-[1.02] transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
              <p className="text-gray-400 mb-4">{p.desc}</p>
              <p className="text-lg font-bold mb-4">{p.price}</p>

              <a
                href={whatsappLink}
                className="inline-block bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:scale-105 transition shadow-lg shadow-white/10"
              >
                Ask on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* VERIFICATION UI */}
      <section className="py-20 px-6 text-center border-t border-white/10">
        <h2 className="text-3xl font-semibold mb-6">
          Verification System
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-10">
          Every batch is internally reviewed before being made available. We prioritize consistency, sourcing integrity, and avoiding low-grade or misrepresented compounds.
        </p>

        <div className="max-w-md mx-auto bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-lg text-left">
          <p className="text-sm text-gray-400 mb-2">Batch Status</p>
          <div className="flex justify-between mb-2">
            <span>Purity</span>
            <span className="text-green-400">99.2%</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Identity Match</span>
            <span className="text-green-400">Confirmed</span>
          </div>
          <div className="flex justify-between">
            <span>Contaminants</span>
            <span className="text-green-400">None Detected</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6 border-t border-white/10">
        <h2 className="text-3xl font-semibold mb-6">
          Ready to Proceed?
        </h2>

        <a
          href={whatsappLink}
          className="bg-white text-black px-10 py-4 rounded-full font-semibold hover:scale-105 transition shadow-xl shadow-white/20"
        >
          Start Chat on WhatsApp
        </a>
      </section>

      {/* DISCLAIMER */}
      <section className="py-10 text-center text-gray-500 text-xs px-6 border-t border-white/10">
        Products are intended for research purposes only. Not for human use.
      </section>
    </div>
  );
}