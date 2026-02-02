
import Blogs from "@/components/layout/Blogs";
import { blogsData } from "@/data/blogsData";
export default function BlogPage() {
    return (
        <div>
            <div className="text-center pt-26">
                <h2 className="font-mono text-4xl md:text-5xl font-bold mb-4">
                    All Articles
                </h2>
                <p className="text-gray-400 text-lg">
                    Insights and knowledge from my development journey
                </p>
            </div>
            <Blogs blogs={blogsData} />
        </div>
    );
}