"use client";

import Image from "next/image";
import { Building2, Shield, Coins, Handshake } from "lucide-react";

export default function ArchitectureShowcase() {
  return (
    <section id="architecture" className="py-20 bg-gradient-to-b from-black via-gray-950 to-black scroll-mt-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-[300px] h-[300px] bg-gradient-to-br from-blue-500/10 via-violet-500/15 to-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-[400px] h-[400px] bg-gradient-to-tl from-purple-500/10 via-blue-500/15 to-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6">
            <Handshake className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-semibold text-blue-400">Strategic Partnership</span>
          </div>

          <div className="relative inline-block mb-6">
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white">
              Architecture
            </h2>
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1.5 bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500 rounded-full" />
          </div>
          <p className="text-lg sm:text-2xl text-gray-400 font-light max-w-4xl mx-auto leading-relaxed">
            NorChain x Coinbase: A new architecture for digital trust combining Islamic finance with cutting-edge blockchain technology
          </p>
        </div>

        {/* Main infographic showcase */}
        <div className="mb-16">
          <div className="relative bg-gray-900/40 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 sm:p-12 shadow-2xl">
            {/* Background glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-violet-500/10 to-cyan-500/5 rounded-3xl blur-3xl" />
            
            <div className="relative">
              <Image
                src="/norchain-features-infographic.png"
                alt="NorChain x Coinbase Architecture - Digital Trust Infrastructure showing Islamic finance compliance, mobile validation, and enterprise features"
                width={2172}
                height={1071}
                className="w-full h-auto rounded-2xl shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>

        {/* Key highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              Icon: Building2,
              title: "Enterprise Ready",
              description: "Built for institutional adoption with bank-grade security and compliance frameworks",
              color: "from-blue-400 to-cyan-500"
            },
            {
              Icon: Shield,
              title: "Islamic Compliance",
              description: "Sharia-compliant architecture with built-in governance and ethical guidelines",
              color: "from-emerald-400 to-green-500"
            },
            {
              Icon: Coins,
              title: "Stable Assets",
              description: "Regulated financial backbone with collateral deposits and stable token models",
              color: "from-amber-400 to-orange-500"
            },
            {
              Icon: Handshake,
              title: "Strategic Alliance",
              description: "Coinbase partnership bringing institutional-grade infrastructure to Islamic finance",
              color: "from-violet-400 to-purple-500"
            }
          ].map((item, idx) => (
            <div key={idx} className="group">
              <div className="relative bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 h-full transition-all duration-300 hover:bg-gray-800/60 hover:border-gray-600/70 hover:transform hover:scale-105 hover:-translate-y-1 shadow-xl">
                <div className="relative flex-shrink-0 mb-4">
                  <div className={`absolute -inset-1 bg-gradient-to-br ${item.color} rounded-xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300`} />
                  <div className={`relative h-12 w-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <item.Icon className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                </div>

                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300">
                  {item.title}
                </h4>
                <p className="text-base text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {item.description}
                </p>

                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl`} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA section */}
        <div className="text-center">
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 rounded-3xl blur-xl opacity-20" />
            <a
              href="#applications"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#applications")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative group inline-flex items-center gap-4 px-16 py-6 bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 text-white rounded-3xl font-bold text-xl tracking-wide hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 hover:scale-105"
            >
              <span className="relative">Explore Applications</span>
              <svg className="w-6 h-6 transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>

              {/* Button overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}