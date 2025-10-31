function BookCard({ book }) {
  const cover = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/150x200?text=No+Cover";

  return (
    <div className="bg-white shadow rounded-lg p-4 text-center hover:shadow-md transition">
      <img
        src={cover}
        alt={book.title}
        className="mx-auto mb-3 w-32 h-48 object-cover rounded"
      />
      <h2 className="font-semibold text-lg">{book.title}</h2>
      <p className="text-sm text-gray-600">
        {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
      </p>
      <p className="text-sm text-gray-500">
        {book.first_publish_year || "N/A"}
      </p>
    </div>
  );
}

export default BookCard;
