import {
  Code2,
  Server,
  Database,
  Cloud,
  Container,
  GitBranch,
} from "lucide-react";

export default function TechStack(){
      const frontend = [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "TS" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Redux", icon: "🔄" },
  ];
    const backend = [
    { name: "Node.js", icon: "🟢" },
    { name: "Express", icon: "🚂" },
    { name: "Python", icon: "🐍" },
    { name: "GraphQL", icon: "◈" },
    { name: "REST APIs", icon: "🔌" },
  ];

  const devops = [
    { name: "PostgreSQL", icon: "🐘" },
    { name: "MongoDB", icon: "🍃" },
    { name: "Docker", icon: "🐳" },
    { name: "AWS", icon: "☁️" },
    { name: "Git", icon: "📦" },
  ];
    return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-4">
            Core Competencies
          </h2>
          <p className="text-gray-400 text-lg">
            Technologies I work with daily
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-[#007AFF]/50 transition-all group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-[#007AFF]/10 flex items-center justify-center group-hover:bg-[#007AFF]/20 transition-colors">
                <Code2 className="w-6 h-6 text-[#007AFF]" />
              </div>
              <h3 className="font-mono text-xl font-semibold">Frontend</h3>
            </div>
            <div className="space-y-3">
              {frontend.map((tech, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="font-medium">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-[#007AFF]/50 transition-all group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-[#007AFF]/10 flex items-center justify-center group-hover:bg-[#007AFF]/20 transition-colors">
                <Server className="w-6 h-6 text-[#007AFF]" />
              </div>
              <h3 className="font-mono text-xl font-semibold">Backend</h3>
            </div>
            <div className="space-y-3">
              {backend.map((tech, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="font-medium">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-[#007AFF]/50 transition-all group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-[#007AFF]/10 flex items-center justify-center group-hover:bg-[#007AFF]/20 transition-colors">
                <Database className="w-6 h-6 text-[#007AFF]" />
              </div>
              <h3 className="font-mono text-xl font-semibold">
                Database & DevOps
              </h3>
            </div>
            <div className="space-y-3">
              {devops.map((tech, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="font-medium">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
    );
}