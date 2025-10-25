"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function NewsDetails() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("articles")) || [];
    setArticle(saved[id]);
  }, [id]);

  if (!article) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      {article.urlToImage && (
        <img src={article.urlToImage} alt={article.title} className="w-full h-64 object-cover rounded" />
      )}
      <h1 className="text-3xl font-bold mt-4 mb-2">{article.title}</h1>
      <p className="text-black-600 mb-2">
        {article.source.name} • {article.author || "Unknown"} •{" "}
        {new Date(article.publishedAt).toLocaleDateString()}
      </p>
      <p className="mt-4 text-lg">{article.content || article.description}</p>
    </div>
  );
}
