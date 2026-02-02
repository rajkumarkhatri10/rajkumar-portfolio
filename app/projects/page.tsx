import Project from "@/components/layout/Project";
import { projects } from "@/data/projects";

export default function ProjectPage() {
    return (
        <div className="pt-26">
            <div className="text-center">
                <h2 className="font-mono text-4xl md:text-5xl font-bold mb-4">
                    All Projects
                </h2>
                <p className="text-gray-400 text-lg">Building production-ready applications</p>
            </div>
            <Project project={projects} />
        </div>
    );
}