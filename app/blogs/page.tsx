"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Adi Kailash Yatra 2026 Latest Status: Monsoon Suspensions & Reopening Updates",
    slug: "adi-kailash-yatra-status-monsoon-updates",
    excerpt: "Planning a high-altitude pilgrimage to the Indo-Tibet border requires balancing spiritual intent with strict operational realities and weather advisories.",
    author: "Local Ground Team",
    date: "July 14, 2026",
    category: "Real-time Updates",
    readTime: "4 min read",
  },
  {
    id: "2",
    title: "Inner Line Permit (ILP) for Adi Kailash 2026: Complete Application Guide",
    slug: "inner-line-permit-ilp-adi-kailash-guide",
    excerpt: "The Inner Line Permit (ILP) is a mandatory travel document for Indian citizens visiting restricted border zones in Vyas Valley. Here is the step-by-step process.",
    author: "Permit Desk Pithoragarh",
    date: "July 10, 2026",
    category: "Permits & Safety",
    readTime: "6 min read",
  },
  {
    id: "3",
    title: "Is Adi Kailash Yatra Safe for Senior Citizens? A Complete Health & Fitness Guide",
    slug: "is-adi-kailash-yatra-safe-for-senior-citizens",
    excerpt: "Discover essential altitude tips, medical checklist requirements, and road connectivity updates making the Yatra accessible for elderly pilgrims.",
    author: "Medical & Safety Cell",
    date: "July 1, 2026",
    category: "Pilgrim Guide",
    readTime: "5 min read",
  },
  {
    id: "4",
    title: "Darma Valley Trek 2026: Hidden Villages, Permits & Best Season to Visit",
    slug: "darma-valley-trek-2026",
    excerpt: "Tucked along the Dhauliganga, Darma Valley remains one of Kumaon's least-explored borderland treks — here's what to know about its villages, ILP requirements, and route conditions.",
    author: "Local Ground Team",
    date: "July 20, 2026",
    category: "Pilgrim Guide",
    readTime: "5 min read",
  },
  {
    id: "5",
    title: "Char Dham Yatra 2026: Route Plan, Registration & Travel Advisory",
    slug: "char-dham-yatra-route-registration-advisory",
    excerpt: "From online registration to road conditions across Yamunotri, Gangotri, Kedarnath, and Badrinath, here's a complete planning guide for this year's Yatra season.",
    author: "Permit Desk Pithoragarh",
    date: "July 25, 2026",
    category: "Permits & Safety",
    readTime: "7 min read",
  },
  {
    id: "6",
    title: "Kailash Mansarovar Yatra 2026: Batches, Documentation & China Route Updates",
    slug: "kailash-mansarovar-yatra-2026",
    excerpt: "With the Kailash Mansarovar Yatra resuming via the China route, pilgrims should know the latest on batch schedules, medical fitness norms, and required paperwork.",
    author: "Local Ground Team",
    date: "July 28, 2026",
    category: "Real-time Updates",
    readTime: "6 min read",
  },
];

export default function BlogListingPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const MotionDiv = motion.div as any;

  const categories = ["All", "Real-time Updates", "Permits & Safety", "Pilgrim Guide"];

  const filteredPosts = selectedCategory === "All"
    ? blogPosts
    : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      
      {/* Header */}
      <header className="bg-slate-900 text-white pt-20 pb-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-amber-500 font-bold uppercase tracking-wider text-xs">
            Himalayan Legends & Travel Diaries
          </span>
          <h1 className="text-3xl md:text-5xl font-black mt-2 mb-4">
            Stories, Field Guides & Borderland Insights
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto">
            Direct operational updates, permit walkthroughs, and cultural guides straight from local Himalayan explorers.
          </p>
        </div>
      </header>

      {/* Category Filter Pills */}
      <div className="max-w-5xl mx-auto px-4 -mt-6">
        <div className="bg-white p-3 rounded-2xl shadow-md border border-slate-200 flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-amber-500 text-slate-950 shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <MotionDiv
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <article className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="bg-amber-50 text-amber-800 font-bold px-2.5 py-1 rounded-md border border-amber-200/50">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="text-xl font-extrabold text-slate-900 mb-3 hover:text-amber-600 transition-colors">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">By {post.author} • {post.date}</span>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
                  >
                    Read Article →
                  </Link>
                </div>
              </article>
            </MotionDiv>
          ))}
        </div>
      </main>

    </div>
  );
}