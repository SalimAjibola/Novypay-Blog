"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";

const POSTS = [
  {
    id: 1,
    title: "The Future of Payments with Novy Pay",
    category: "Fintech",
    description: "How Novy Pay is shaping seamless and secure payments across the globe.",
    image: "https://source.unsplash.com/800x600/?finance,technology",
  },
  {
    id: 2,
    title: "Top 5 Payment Trends in 2025",
    category: "Industry",
    description: "Stay ahead with these transformative trends reshaping global commerce.",
    image: "https://source.unsplash.com/800x600/?money,banking",
  },
  {
    id: 3,
    title: "Why Digital Wallets Are Taking Over",
    category: "Innovation",
    description: "The rise of digital wallets and how Novy Pay is leading the charge.",
    image: "https://source.unsplash.com/800x600/?wallet,digital",
  },
];

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filteredPosts, setFilteredPosts] = useState(POSTS);

  
  const [date, setDate] = useState("");

  useEffect(() => {
    
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const today = new Date();
    const formatted = `${today.getDate().toString().padStart(2, "0")}/${(today.getMonth() + 1)
      .toString()
      .padStart(2, "0")}/${today.getFullYear()}`;
    setDate(formatted);
  }, []);

  useEffect(() => {
    const results = POSTS.filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredPosts(results);
  }, [search]);

  return (
    <main className="min-h-screen bg-black text-white">
      
      <section className="relative flex flex-col items-center justify-center text-center py-32 px-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Novy Pay Blog
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Insights, trends, and updates on the future of global payments.
          </p>
        </motion.div>

        
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.2, 0.4] }}
          transition={{ repeat: Infinity, duration: 6 }}
          className="absolute w-96 h-96 bg-purple-700 rounded-full blur-3xl opacity-30"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.15, 0.3] }}
          transition={{ repeat: Infinity, duration: 8 }}
          className="absolute w-72 h-72 bg-pink-600 rounded-full blur-3xl opacity-30 top-20 left-20"
        />
      </section>

      
      <section className="max-w-4xl mx-auto px-6 -mt-12 relative z-10">
        <div className="bg-neutral-900 rounded-2xl shadow-lg p-4 flex items-center gap-3">
          <Search className="text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search articles..."
            className="flex-1 bg-transparent outline-none text-sm placeholder-gray-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      
      <section id="latest" className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-10">
          <h2 className="text-3xl font-bold">Latest from Novy Pay blog</h2>
          <div className="text-xs text-neutral-400 mt-1">{date}</div>
        </div>

        {loading ? (
          
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-neutral-900 rounded-xl p-4 animate-pulse">
                <div className="h-40 bg-neutral-800 rounded-lg mb-4"></div>
                <div className="h-4 bg-neutral-800 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-neutral-800 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : filteredPosts.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-neutral-900 rounded-xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition transform"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <span className="inline-block mb-2 text-xs font-semibold uppercase tracking-wider bg-purple-700 rounded-full px-2 py-1">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
                  <p className="text-gray-400 text-sm">{post.description}</p>
                  <button className="mt-4 flex items-center gap-1 text-purple-400 hover:text-pink-500 transition text-sm font-semibold">
                    Read more <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-gray-500">No articles found.</div>
        )}
      </section>

      
      <footer className="bg-neutral-950 py-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Novy Pay. All rights reserved.
      </footer>
    </main>
  );
}
