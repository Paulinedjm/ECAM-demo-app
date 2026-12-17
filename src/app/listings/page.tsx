import Link from "next/link";
import { deleteListing, getListings } from "@/lib/listing";

export const dynamic = "force-dynamic";

export default async function ListingPage() {
  const listing = await getListings();

  return (
    <section className="max-w-2xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            My Anounces
          </h1>
        </div>

        <Link
          href="/listings/new"
          className="bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg px-4 py-2 transition-colors"
        >
          + Add Anounce
        </Link>
      </div>

      {listing.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow p-8 text-center text-slate-500">
          No anounces yet.
        </div>
      ) : (
        <ul className="space-y-4">
          {listing.map((listing) => (
            <li
              key={listing.id}
              className="bg-white rounded-2xl shadow border border-slate-100 p-6 hover:shadow-lg transition-shadow"
            >
              <Link href={`/listings/${listing.id}`} className="block">
                <h2 className="text-xl font-bold text-slate-900 hover:text-blue-900">
                  {listing.title}
                </h2>
                <p className="text-xl text-slate-600 mt-2">
                  {listing.price} €{" "}
                </p>
                <p className="text-sm text-slate-600 mt-3 line-clamp-2">
                  {listing.content}
                </p>
                <p className="text-sm text-slate-500 mt-1 line-clamp-3">
                  {listing.createdAt.toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}{" "}
                  {/* date */}
                </p>
              </Link>

              <form
                action={deleteListing.bind(null, listing.id)}
                className="mt-4"
              >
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
