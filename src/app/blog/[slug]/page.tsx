import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { blogPosts } from "../data";

// Generate static params for all known blog posts
export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Format content to have paragraphs
  const formattedContent = post.content.split('\n\n').map((paragraph, index) => (
    <p key={index} className="mb-6 leading-relaxed">
      {paragraph}
    </p>
  ));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0d1310] pt-20 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <Link 
          href="/blog" 
          className="inline-flex items-center text-gray-500 hover:text-[var(--color-primary)] dark:text-gray-400 dark:hover:text-[var(--color-secondary)] transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to all articles
        </Link>
        
        <article className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute top-6 left-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-[var(--color-primary)] dark:text-[var(--color-secondary)] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
              {post.category}
            </div>
          </div>
          
          <div className="p-8 md:p-12 lg:p-16">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900 dark:text-white leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center text-gray-500 dark:text-gray-400 mb-10 gap-6 border-b border-gray-100 dark:border-gray-700 pb-8">
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                <span>{post.author}</span>
              </div>
            </div>
            
            <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
              {formattedContent}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
