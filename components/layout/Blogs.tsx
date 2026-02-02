import { Calendar, Clock, Tag, ArrowRight } from "lucide-react";
import { blogsData } from "@/data/blogsData";
import { BlogType } from "@/types/blogsTypes";
import { JSX } from "react";
import Link from "next/link";

type BlogsProps = {
  blogs: BlogType[],
  limit?: number,
  showViewAll?: boolean
}

export default function Blogs({ blogs, limit, showViewAll }: BlogsProps): JSX.Element {
  const visibleBlogs = limit ? blogs.slice(0, limit) : blogs;
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Backend":
        return "from-blue-600/20 to-cyan-600/20 border-blue-500/30 text-blue-400";
      case "Frontend":
        return "from-purple-600/20 to-pink-600/20 border-purple-500/30 text-purple-400";
      case "DevOps":
        return "from-orange-600/20 to-red-600/20 border-orange-500/30 text-orange-400";
      case "Development":
        return "from-green-600/20 to-teal-600/20 border-green-500/30 text-green-400";
      default:
        return "from-gray-600/20 to-gray-800/20 border-gray-500/30 text-gray-400";
    }
  };
  return (
    <section id="blogs" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* <div className="text-center mb-16">
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-4">
            Latest Articles
          </h2>
          <p className="text-gray-400 text-lg">
            Insights and knowledge from my development journey
          </p>
        </div> */}

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="group bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden hover:border-[#007AFF]/50 transition-all hover:scale-105"
            >
              <div
                className={`h-48 bg-gradient-to-br ${blog.image} flex items-center justify-center relative overflow-hidden`}
              >
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-6 left-6 w-24 h-24 border-2 border-white/30 rounded-lg"></div>
                  <div className="absolute bottom-6 right-6 w-20 h-20 border-2 border-white/30 rounded-lg"></div>
                </div>
                <span className="text-sm font-mono text-white/30">
                  Article #{blog.id}
                </span>
              </div>

              <div className="p-8 space-y-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-xs px-3 py-1 rounded-full border ${getCategoryColor(
                      blog.category
                    )}`}
                  >
                    {blog.category}
                  </span>
                  <div className="flex items-center gap-4 text-xs text-gray-500 ml-auto">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {blog.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {blog.readTime}
                    </div>
                  </div>
                </div>

                <h3 className="font-mono text-xl font-semibold group-hover:text-[#007AFF] transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                  {blog.excerpt}
                </p>

                <button className="inline-flex items-center gap-2 text-[#007AFF] hover:text-[#0066CC] font-medium transition-colors group/btn">
                  Read Article
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>
        {
          showViewAll && (
            <div className="text-center">
              <button className="group inline-flex items-center gap-2 text-[#007AFF] hover:text-[#0066CC] font-medium transition-colors">
                <Link href="/blogs">View All Articles</Link>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )
        }
      </div>
    </section>
  );
}