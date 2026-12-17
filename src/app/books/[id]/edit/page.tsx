import Link from "next/link";
import { notFound } from "next/navigation";
import { editBook, getBook } from "@/lib/book";

export const dynamic = "force-dynamic";

type EditBookPageProps = { params: Promise<{ id: string }> };

export default async function EditBookPage({ params }: EditBookPageProps) {
  const id = Number((await params).id);
  const book = await getBook(id);

  if (!book) notFound();
  return (
    <section className="max-w-2xl mx-auto py-10 px-4">
      <Link
        href={`/books/${book.id}`}
        className="text-sm text-slate-500 hover:text-blue-900 hover:underline"
      >
        ← Back to Book
      </Link>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 mt-4">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          Edit Book
        </h1>

        <form action={editBook} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Title
            <input
              type="text"
              name="title"
              placeholder="My new book"
              required
              className="border border-slate-300 rounded-lg px-3 py-2 text-base font-normal
                                       focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Author
            <input
              type="text"
              name="author"
              placeholder="Author name"
              required
              className="border border-slate-300 rounded-lg px-3 py-2 text-base font-normal
                                        focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Content
            <textarea
              name="content"
              placeholder="Write your thoughts here..."
              required
              className="border border-slate-300 rounded-lg px-3 py-2 text-base font-normal
                                            focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
            />
          </label>

          <button className="bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg py-2.5 transition-colors">
            Save changes
          </button>
        </form>
      </div>
    </section>
  );
}
