import Link from "next/link";

export default function NewsCard({ article, index }) {
  const id = index; // using index for unique dynamic route
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      {article.urlToImage && (
        <img src={article.urlToImage} alt={article.title} className="w-full h-48 object-cover" />
      )}
      <div className="p-4">
        <h2 className="text-lg font-extrabold text-blue-400 mb-2">{article.title}</h2>
        <p className="text-sm text-gray-600 mb-2">{article.description}</p>
        <div className="text-xs text-gray-500 mb-2">
          {article.source.name} • {new Date(article.publishedAt).toLocaleDateString()}
        </div>
        <Link
          href={`/news/${id}`}
          className="text-blue-600 font-medium hover:underline"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}
