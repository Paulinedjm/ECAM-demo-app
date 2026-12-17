import Link from "next/link";
import { notFound } from "next/navigation";
import { getListing, deleteListing } from "@/lib/listing";

export const dynamic = "force-dynamic";

type ListingPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ListingPage({ params }: ListingPageProps) {
  const id = Number((await params).id);
  const listing = await getListing(id);

  if (!listing) notFound();
  return (
    <section className="max-w-2xl mx-auto py-10 px-4">
      <Link
        href="/listings"
        className="text-sm text-slate-500 hover:text-blue-900 hover:underline"
      >
        ← Back to Anounces
      </Link>

      <article className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 mt-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {listing.title}
        </h1>
        <p className="text-xs text-slate-400 mt-2">
          {listing.createdAt.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}{" "}
          {/* date */}
        </p>

        <p className="text-slate-700 leading-relaxed whitespace-pre-line mt-6">
          {listing.price}
        </p>

        <p className="text-slate-700 leading-relaxed whitespace-pre-line mt-6">
          {listing.content}
        </p>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <Link
            href={`/listings/${listing.id}/edit`}
            className="text-sm font-medium text-blue-800 hover:underline"
          >
            Edit
          </Link>
        </div>

        <form action={deleteListing.bind(null, listing.id)} className="mt-4">
          <button className="text-red-600 hover:underline text-sm">
            Delete
          </button>
        </form>
      </article>
    </section>
  );
}
