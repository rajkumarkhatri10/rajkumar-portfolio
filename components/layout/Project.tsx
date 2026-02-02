import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectType } from "@/types/projects";
import { JSX } from "react";
import Link from "next/link";


type ProjectProps = {
    project: ProjectType[],
    limit?:number,
    showViewAll?:boolean
 

}

export default function Project({project,limit,showViewAll}:ProjectProps):JSX.Element{
    const visibleProjects = limit ? project.slice(0, limit) : project;

    return (
            <section id="projects" className="py-24 px-6 pb-32">
      <div className="max-w-7xl mx-auto">
        {/* <div className="text-center mb-16">
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg">Building production-ready applications</p>
        </div> */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProjects.map((project, idx) => (
            <div
              key={idx}
              className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden hover:border-[#007AFF]/50 transition-all hover:scale-105"
            >
              <div className={`h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 w-20 h-20 border-2 border-white/30 rounded-lg"></div>
                  <div className="absolute bottom-4 right-4 w-16 h-16 border-2 border-white/30 rounded-lg"></div>
                </div>
                <div className="relative text-4xl font-mono font-bold opacity-50">
                  {`<${idx + 1}/>`}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="font-mono text-lg font-semibold group-hover:text-[#007AFF] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="text-xs px-3 py-1 rounded-full bg-[#007AFF]/10 text-[#007AFF] border border-[#007AFF]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <button className="text-sm text-gray-400 hover:text-[#007AFF] transition-colors flex items-center gap-1">
                    <Github className="w-4 h-4" />
                    Code
                  </button>
                  <button className="text-sm text-gray-400 hover:text-[#007AFF] transition-colors flex items-center gap-1">
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
          {
            showViewAll && (
              <div className="text-center mt-12">
          <button className="group inline-flex items-center gap-2 text-[#007AFF] hover:text-[#0066CC] font-medium transition-colors">
            
            <Link href="/projects">View All Projects</Link>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
            </div>
            )
          }
      </div>
    </section>
    )
}