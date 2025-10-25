"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import NewsCard from "../../../components/NewsCard";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const [articles, setArticles] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await fetch(
          `https://newsapi.org/v2/top-headlines?country=us&category=${categoryName}&apiKey=${process.env.NEXT_PUBLIC_NEWS_API_KEY}`
        );
        const data = await res.json();

        if (data.articles && Array.isArray(data.articles)) {
          setArticles(data.articles);
        } else {
          setArticles([]); 
        }
      } catch (err) {
        console.error("Error fetching category news:", err);
        setError("Failed to load category news.");
        setArticles([]); 
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [categoryName]);

  if (loading) return <p>Loading {categoryName} news...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 capitalize">{categoryName} News</h1>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
        {articles.length > 0 ? (
          articles.map((article, index) => (
            <NewsCard key={index} article={article} index={index} />
          ))
        ) : (
          <p className="text-gray-500">No news found for this category.</p>
        )}
      </div>
    </div>
  );
}
