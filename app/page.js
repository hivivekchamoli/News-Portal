"use client";
import { useEffect, useState } from "react";
import NewsCard from "../components/NewsCard";
import SearchBar from "../components/SearchBar";

export default function HomePage() {
  const [articles, setArticles] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async (query) => {
  try {
    const url = query
      ? `https://newsapi.org/v2/everything?q=${query}&apiKey=${process.env.NEXT_PUBLIC_NEWS_API_KEY}`
      : `https://newsapi.org/v2/top-headlines?country=in&apiKey=${process.env.NEXT_PUBLIC_NEWS_API_KEY}`;

    const res = await fetch(url);
    const data = await res.json();

    console.log("Fetched data:", data); // ✅ Add this line

    if (data.articles && Array.isArray(data.articles)) {
      setArticles(data.articles);
      setFiltered(data.articles);
      localStorage.setItem("articles", JSON.stringify(data.articles));
    } else {
      setArticles([]);
      setFiltered([]);
    }
  } catch (err) {
    console.error("Error fetching news:", err);
    setArticles([]);
    setFiltered([]);
  }
};



  const handleSearch = (query) => fetchNews(query);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Latest News</h1>
      <SearchBar onSearch={handleSearch} />
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
        {filtered.length > 0 ? (
          filtered.map((article, index) => (
            <NewsCard key={index} article={article} index={index} />
          ))
        ) : (
          <p className="text-gray-500">No news articles found.</p>
        )}
      </div>
    </div>
  );
}
