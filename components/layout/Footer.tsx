import { Github, Linkedin, Twitter, Mail, Heart, Code2 } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();
    return (
         <footer className="bg-black/50 backdrop-blur-lg border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-6 h-6 text-[#007AFF]" />
              <span className="font-mono font-bold">RKK Dev</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Full-stack developer crafting elegant solutions to complex problems.
            </p>
          </div>

          <div>
            <h4 className="font-mono font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-[#007AFF] text-sm transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-[#007AFF] text-sm transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="text-gray-400 hover:text-[#007AFF] text-sm transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#blogs" className="text-gray-400 hover:text-[#007AFF] text-sm transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-[#007AFF] text-sm transition-colors">
                  Resume
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#007AFF] text-sm transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#007AFF] text-sm transition-colors">
                  Source Code
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#007AFF] text-sm transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-[#007AFF]/20 border border-gray-700 hover:border-[#007AFF] flex items-center justify-center transition-all group"
                title="GitHub"
              >
                <Github className="w-5 h-5 text-gray-400 group-hover:text-[#007AFF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-[#007AFF]/20 border border-gray-700 hover:border-[#007AFF] flex items-center justify-center transition-all group"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-[#007AFF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-[#007AFF]/20 border border-gray-700 hover:border-[#007AFF] flex items-center justify-center transition-all group"
                title="Twitter"
              >
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-[#007AFF]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-[#007AFF]/20 border border-gray-700 hover:border-[#007AFF] flex items-center justify-center transition-all group"
                title="Email"
              >
                <Mail className="w-5 h-5 text-gray-400 group-hover:text-[#007AFF]" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Raj kumar khatri. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              Built with
              <Heart className="w-4 h-4 text-[#007AFF]" />
              using React & Tailwind CSS
            </div>
          </div>
        </div>
      </div>
    </footer>
    );
}