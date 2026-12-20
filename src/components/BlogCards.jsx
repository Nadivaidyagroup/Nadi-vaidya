// src/components/BlogCards.jsx
// ब्लॉग लेखों के कार्ड — ब्लॉग पेज, लेख के नीचे "और लेख", और होम पेज पर।

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { categoryOf, hindiDate } from "../data/blogCategories.js";
import { BASE_LANG, blogText, langDate, postPath } from "../data/blogLanguages.js";
import "../pages/blog.css";
import NvIcon from "./NvIcon.jsx";

export function BlogCard({ post }) {
  const cat = categoryOf(post.category);
  const lang = post.lang || BASE_LANG;
  const hi = lang === BASE_LANG;
  return (
    <Link to={postPath(post.slug, lang)} className="blog-card" lang={lang}>
      <div className="blog-card-img">
        {post.image ? (
          <img src={post.image} alt={post.title} loading="lazy" />
        ) : (
          <div className="blog-card-noimg" aria-hidden="true"><NvIcon n="article" size={64} /></div>
        )}
      </div>
      <div className="blog-card-body">
        {cat && <span className="blog-chip">{hi ? cat.hi : cat.en}</span>}
        <h3>{post.title}</h3>
        {hi && post.title_en && <p className="blog-card-en">{post.title_en}</p>}
        {post.excerpt && <p className="blog-card-excerpt">{post.excerpt}</p>}
        <span className="blog-card-meta">
          {hi ? hindiDate(post.created_at) : langDate(post.created_at, lang)} •{" "}
          <span className="blog-read">{blogText(lang).readMore}</span>
          {post.langs?.length > 1 && <span className="blog-card-langs"> • <NvIcon n="world" /> {post.langs.length}</span>}
        </span>
      </div>
    </Link>
  );
}

export function BlogGrid({ posts }) {
  return (
    <div className="blog-grid">
      {posts.map((p) => (
        <BlogCard post={p} key={p.id} />
      ))}
    </div>
  );
}

// होम पेज: नए 3 लेख (कोई लेख न हो तो यह हिस्सा दिखता ही नहीं)
export function LatestArticles() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let alive = true;
    axios
      .get("/api/clinic-blogs/list.php", { params: { limit: 3 } })
      .then((r) => {
        if (alive && r.data?.success) setPosts(r.data.data || []);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!posts.length) return null;

  return (
    <section className="home-blog">
      <div className="container">
        <h2 className="home-section-title">स्वास्थ्य लेख</h2>
        <p className="home-section-sub">
          रोगों पर नाड़ी वैद्य की सलाह • <Link to="/blog">सभी लेख देखें →</Link>
        </p>
        <BlogGrid posts={posts} />
      </div>
    </section>
  );
}
