import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Briefcase,
  Award,
  Calendar,
  ArrowLeft,
  Camera,
} from "lucide-react";


export default function Profile(){
    return (
     <div className="min-h-screen bg-[#121212]">
      <div className="relative">
        <div className="h-80 bg-gradient-to-br from-[#007AFF]/30 via-[#007AFF]/10 to-[#121212] relative overflow-hidden">
        
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 right-20 w-40 h-40 border-2 border-[#007AFF]/30 rounded-lg transform rotate-45"></div>
            <div className="absolute bottom-10 left-10 w-32 h-32 border-2 border-[#007AFF]/30 rounded-lg transform -rotate-12"></div>
          </div>    
          <button className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#007AFF]/20 border border-[#007AFF]/50 flex items-center justify-center hover:bg-[#007AFF]/30 transition-colors">
            <Camera className="w-6 h-6 text-[#007AFF]" />
          </button>
        </div>

        <div className="relative -mt-24 px-6 pb-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="relative">
                <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-[#007AFF]/40 to-[#0066CC]/40 border-4 border-[#121212] overflow-hidden flex items-center justify-center">
                  <div className="w-full h-full bg-gradient-to-br from-blue-500/50 to-purple-500/50 flex items-center justify-center">
                    <span className="text-6xl font-bold text-white/40">AK</span>
                  </div>
                </div>
                <button className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-[#007AFF] flex items-center justify-center hover:bg-[#0066CC] transition-colors shadow-lg">
                  <Camera className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="flex-1 pt-4 space-y-4">
                <div>
                  <h1 className="font-mono text-5xl font-bold mb-2">
                    Raj Kumar
                  </h1>
                  <h2 className="text-2xl text-[#007AFF] font-light">
                    Full-Stack Developer | Tech Enthusiast
                  </h2>
                </div>

                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-5 h-5 text-[#007AFF]" />
                        Katunje 5, suryabinayak
                      </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Briefcase className="w-5 h-5 text-[#007AFF]" />
                    1 Years Experience
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-5 h-5 text-[#007AFF]" />
                    Joined Nov 2019
                  </div>
                </div>

                <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
                  Passionate developer with expertise in building scalable web
                  applications. I specialize in full-stack development with
                  React, Node.js, and modern cloud technologies. Always excited
                  to collaborate on innovative projects.
                </p>

                <div className="flex gap-4 pt-4">
                  <a
                    href="mailto:alex.kendrick@example.com"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#007AFF] hover:bg-[#0066CC] text-white rounded-lg font-medium transition-all hover:scale-105"
                  >
                    <Mail className="w-5 h-5" />
                    Contact Me
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#007AFF] text-[#007AFF] hover:bg-[#007AFF]/10 rounded-lg font-medium transition-all"
                  >
                    <Linkedin className="w-5 h-5" />
                    LinkedIn
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-700 text-gray-300 hover:border-[#007AFF] hover:text-[#007AFF] rounded-lg font-medium transition-all"
                  >
                    <Github className="w-5 h-5" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-16">
        <div className="max-w-5xl mx-auto space-y-16">
          <div>
            <h3 className="font-mono text-3xl font-bold mb-8">About Me</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
                <h4 className="font-mono font-semibold text-[#007AFF] mb-4">
                  Professional Background
                </h4>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-[#007AFF] font-bold">•</span>
                    <span>Senior Full-Stack Developer at TechCorp Inc.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#007AFF] font-bold">•</span>
                    <span>Previously: Frontend Lead at StartupXYZ</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#007AFF] font-bold">•</span>
                    <span>Open Source Contributor</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
                <h4 className="font-mono font-semibold text-[#007AFF] mb-4">
                  Education
                </h4>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-[#007AFF] flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">B.S. Computer Science</p>
                      <p className="text-sm text-gray-400">
                        Stanford University, 2019
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-[#007AFF] flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">
                        AWS Solutions Architect Certified
                      </p>
                      <p className="text-sm text-gray-400">AWS, 2023</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-3xl font-bold mb-8">
              Skills & Expertise
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Frontend",
                  skills: [
                    "React",
                    "Next.js",
                    "TypeScript",
                    "Tailwind CSS",
                    "Redux",
                  ],
                },
                {
                  title: "Backend",
                  skills: [
                    "Node.js",
                    "Express",
                    "Python",
                    "PostgreSQL",
                    "MongoDB",
                  ],
                },
                {
                  title: "DevOps",
                  skills: ["Docker", "AWS", "CI/CD", "Linux", "Git"],
                },
              ].map((category, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-6"
                >
                  <h4 className="font-mono font-semibold text-[#007AFF] mb-4">
                    {category.title}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIdx) => (
                      <span
                        key={skillIdx}
                        className="px-3 py-1 rounded-full bg-[#007AFF]/10 text-[#007AFF] border border-[#007AFF]/20 text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-3xl font-bold mb-8">
              Contact Information
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 flex items-start gap-4">
                <Mail className="w-6 h-6 text-[#007AFF] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-gray-400 mb-1">Email</p>
                  <a
                    href="mailto:alex.kendrick@example.com"
                    className="text-white hover:text-[#007AFF] transition-colors font-medium"
                  >
                    alex.kendrick@example.com
                  </a>
                </div>
              </div>
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 flex items-start gap-4">
                <Linkedin className="w-6 h-6 text-[#007AFF] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm text-gray-400 mb-1">LinkedIn</p>
                  <a
                    href="#"
                    className="text-white hover:text-[#007AFF] transition-colors font-medium"
                  >
                    linkedin.com/in/alexkendrick
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    );
}