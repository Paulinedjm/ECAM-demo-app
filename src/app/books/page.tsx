import Link from "next/link";
import { deleteBook, getBooks } from "@/lib/book";

export const dynamic = "force-dynamic";

export default async function BookPage() {
  const book = await getBooks();

  return (
    <section className="max-w-2xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            My Books
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Thoughts and notes about what I&apos;m reading
          </p>
        </div>

        <Link
          href="/books/new"
          className="bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg px-4 py-2 transition-colors"
        >
          + Add Book
        </Link>
      </div>

      {book.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow p-8 text-center text-slate-500">
          No books yet.
        </div>
      ) : (
        <ul className="space-y-4">
          {book.map((book) => (
            <li
              key={book.id}
              className="bg-white rounded-2xl shadow border border-slate-100 p-6 hover:shadow-lg transition-shadow"
            >
              <Link href={`/books/${book.id}`} className="block">
                <h2 className="text-xl font-bold text-slate-900 hover:text-blue-900">
                  {book.title}
                </h2>
                <p className="text-sm text-slate-400 mt-1">{book.author}</p>
                <p className="text-sm text-slate-500 mt-2 line-clamp-3">
                  {book.createdAt.toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}{" "}
                  {/* date */}
                </p>
                <p className="text-sm text-slate-600 mt-3 line-clamp-2">
                  {book.content}
                </p>
              </Link>

              <form action={deleteBook.bind(null, book.id)} className="mt-4">
                <button className="text-red-600 hover:underline text-sm">
                  Delete
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
