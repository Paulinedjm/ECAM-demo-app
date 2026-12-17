import Link from "next/link";
import { notFound } from "next/navigation";
import { getBook } from "@/lib/book";

export const dynamic = "force-dynamic";

type BookPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookPage({ params }: BookPageProps) {
  const id = Number((await params).id);
  const book = await getBook(id);

  if (!book) notFound();
  return (
    <section className="max-w-2xl mx-auto py-10 px-4">
      <Link
        href="/books"
        className="text-sm text-slate-500 hover:text-blue-900 hover:underline"
      >
        ← Back to Books
      </Link>

      <article className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 mt-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {book.title}
        </h1>
        <p className="text-xs text-slate-400 mt-2">
          {book.createdAt.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}{" "}
          {/* date */}
        </p>

        <p className="text-slate-700 leading-relaxed whitespace-pre-line mt-6">
          {book.author}
        </p>

        <p className="text-slate-700 leading-relaxed whitespace-pre-line mt-6">
          {book.content}
        </p>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <Link
            href={`/books/edit/${book.id}`}
            className="text-sm font-medium text-blue-800 hover:underline"
          >
            Edit
          </Link>
        </div>
      </article>
    </section>
  );
}
