"use client"
import Button from "../components/ui/Button";
import NavigationBar from "../components/layout/NavigationBar";
import Hero from "../components/layout/Hero";
import Footer from "@/components/layout/Footer";
import TechStack from "@/components/layout/TechStack";
import Project from "@/components/layout/Project";
import { projects } from "@/data/projects";
import Blogs from "@/components/layout/Blogs";
import { blogsData } from "@/data/blogsData";
import Contact from "@/components/layout/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <div className="text-center ">
        <h2 className="font-mono text-4xl md:text-5xl font-bold mb-4">
          Featured Projects
        </h2>
        <p className="text-gray-400 text-lg">Building production-ready applications</p>
      </div>
      <Project project={projects} limit={4} showViewAll={true} />
      <div className="text-center ">
        <h2 className="font-mono text-4xl md:text-5xl font-bold mb-4">
          Latest Articles
        </h2>
        <p className="text-gray-400 text-lg">
          Insights and knowledge from my development journey
        </p>
      </div>
      <Blogs blogs={blogsData} limit={4} showViewAll={true} />
      <Contact />

    </>
  );
}
