"use client"
import { Github, Download, ExternalLink, ArrowRight } from "lucide-react";

import SystemArchitecture from "./SystemArchitecture";

export default function Hero() {
    return (
         <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="max-w-6xl w-full">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="font-mono text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
              RAJ KUMAR KHATRI
            </h1>
            <div className="flex items-center justify-center gap-3 text-2xl md:text-3xl text-gray-400">
              <span className="font-mono">|</span>
              <h2 className="font-light">Full-Stack Developer</h2>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Building scalable and performant web applications with modern
            architectures
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button className="group bg-[#007AFF] hover:bg-[#0066CC] text-white px-8 py-4 rounded-lg font-medium flex items-center gap-2 transition-all hover:scale-105">
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="group border-2 border-[#007AFF] text-[#007AFF] hover:bg-[#007AFF] hover:text-white px-8 py-4 rounded-lg font-medium flex items-center gap-2 transition-all hover:scale-105">
              <Github className="w-5 h-5" />
              GitHub Profile
              <ExternalLink className="w-4 h-4" />
            </button>

            <button className="group border-2 border-gray-700 hover:border-[#007AFF] text-gray-300 hover:text-[#007AFF] px-8 py-4 rounded-lg font-medium flex items-center gap-2 transition-all hover:scale-105">
              <Download className="w-5 h-5" />
              Download Resume
            </button>
          </div>

          <div className="pt-12">
            <SystemArchitecture />
          </div>
        </div>
      </div>
    </section>
    );
}