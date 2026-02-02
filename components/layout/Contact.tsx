import { Mail, Linkedin, Github, Twitter, MapPin, Phone } from 'lucide-react';

export default function Contact(){
    return (
         <section id="contact" className="py-24 px-6 bg-gradient-to-b from-[#121212] to-gray-900/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-lg">
            Let's discuss your project or next big opportunity
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#007AFF]/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-[#007AFF]" />
              </div>
              <div>
                <h3 className="font-mono font-semibold mb-1">Email</h3>
                <p className="text-gray-400">razzkumar115@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#007AFF]/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-[#007AFF]" />
              </div>
              <div>
                <h3 className="font-mono font-semibold mb-1">Phone</h3>
                <p className="text-gray-400">+977 9803885481</p>
                <p className="text-gray-400">+977 9741813256</p>

              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#007AFF]/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#007AFF]" />
              </div>
              <div>
                <h3 className="font-mono font-semibold mb-1">Location</h3>
                <p className="text-gray-400">katunje 5, suryabinayak</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#007AFF] transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#007AFF] transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#007AFF] transition-colors resize-none"
                  placeholder="Your message..."
                ></textarea>
              </div>
              <button className="w-full bg-[#007AFF] hover:bg-[#0066CC] text-white px-6 py-3 rounded-lg font-medium transition-all hover:scale-105">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-12">
          <div className="text-center mb-8">
            <h3 className="font-mono text-xl font-semibold mb-6">Connect On Social</h3>
          </div>
          <div className="flex items-center justify-center gap-6">
            <a href="#" className="w-12 h-12 rounded-lg bg-gray-800 hover:bg-[#007AFF]/20 border border-gray-700 hover:border-[#007AFF] flex items-center justify-center transition-all group">
              <Github className="w-6 h-6 text-gray-400 group-hover:text-[#007AFF]" />
            </a>
            <a href="#" className="w-12 h-12 rounded-lg bg-gray-800 hover:bg-[#007AFF]/20 border border-gray-700 hover:border-[#007AFF] flex items-center justify-center transition-all group">
              <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-[#007AFF]" />
            </a>
            <a href="#" className="w-12 h-12 rounded-lg bg-gray-800 hover:bg-[#007AFF]/20 border border-gray-700 hover:border-[#007AFF] flex items-center justify-center transition-all group">
              <Twitter className="w-6 h-6 text-gray-400 group-hover:text-[#007AFF]" />
            </a>
            <a href="#" className="w-12 h-12 rounded-lg bg-gray-800 hover:bg-[#007AFF]/20 border border-gray-700 hover:border-[#007AFF] flex items-center justify-center transition-all group">
              <Mail className="w-6 h-6 text-gray-400 group-hover:text-[#007AFF]" />
            </a>
          </div>
        </div>
      </div>
    </section>
    );
}