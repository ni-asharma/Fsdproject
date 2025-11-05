"use client";

import { useEffect, useState } from "react";
import { Heart, Trash2 } from "lucide-react"; // icons for like/delete

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [liked, setLiked] = useState({});

  async function fetchPosts() {
    try {
      const res = await fetch("/api/posts");
      if (!res.ok) throw new Error("Failed to fetch posts");
      const data = await res.json();
      setPosts(data.reverse()); // newest first
    } catch (error) {
      console.error(error);
    }
  }

  async function addPost() {
    if (!content.trim()) return;
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      if (!res.ok) throw new Error("Failed to add post");
      setContent("");
      fetchPosts();
    } catch (error) {
      console.error(error);
    }
  }

  async function deletePost(id) {
    try {
      await fetch(`/api/posts/${id}`, { method: "DELETE" });
      fetchPosts();
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  function toggleLike(id) {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white flex flex-col items-center">
      {/* Elegant Gradient Header */}
      <header className="w-full py-5 bg-gradient-to-r from-fuchsia-600 via-purple-700 to-indigo-800 shadow-lg sticky top-0 z-50 border-b border-white/20">
        <h1 className="text-center text-4xl font-extrabold tracking-wide text-white animate-pulse drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">
          CYBERIUM 🪄
        </h1>
      </header>

      {/* Input Section */}
      <section className="w-full max-w-xl mt-10 bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-white/20">
        <div className="flex flex-col gap-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What’s happening in the cyber world?"
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 resize-none text-lg shadow-inner"
            rows="3"
          />
          <div className="flex justify-end">
            <button
              onClick={addPost}
              className="bg-gradient-to-r from-fuchsia-600 to-indigo-700 hover:from-indigo-600 hover:to-fuchsia-600 text-white font-semibold py-2 px-6 rounded-full transition-all shadow-md hover:shadow-fuchsia-400/40"
            >
              Post ✨
            </button>
          </div>
        </div>
      </section>

      {/* Posts Feed */}
      <section className="mt-10 w-full max-w-xl space-y-5 px-3 pb-20">
        {posts.length === 0 && (
          <p className="text-gray-400 text-center mt-20 text-lg">
            No posts yet 😅 — start the conversation!
          </p>
        )}
        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-lg hover:shadow-fuchsia-400/30 transition-all animate-fadeIn"
          >
            <p className="text-base md:text-lg leading-relaxed mb-3">
              {post.content}
            </p>

            <div className="flex justify-between items-center text-sm text-gray-300">
              <button
                onClick={() => toggleLike(post._id)}
                className="flex items-center gap-1 hover:text-fuchsia-400 transition-colors"
              >
                <Heart
                  className={`h-5 w-5 ${
                    liked[post._id] ? "fill-fuchsia-500 text-fuchsia-500" : ""
                  }`}
                />
                {liked[post._id] ? "Liked" : "Like"}
              </button>

              <button
                onClick={() => deletePost(post._id)}
                className="flex items-center gap-1 hover:text-red-400 transition-colors"
              >
                <Trash2 className="h-5 w-5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
