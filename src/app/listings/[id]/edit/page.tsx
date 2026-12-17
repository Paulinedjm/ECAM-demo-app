import Link from "next/link";
import { notFound } from "next/navigation";
import { editListing, getListing } from "@/lib/listing";

export const dynamic = "force-dynamic";

type EditListingPageProps = { params: Promise<{ id: string }> };

export default async function EditListingPage({
  params,
}: EditListingPageProps) {
  const id = Number((await params).id);
  const listing = await getListing(id);

  if (!listing) notFound();
  return (
    <section className="max-w-2xl mx-auto py-10 px-4">
      <Link
        href={`/listings/${listing.id}`}
        className="text-sm text-slate-500 hover:text-blue-900 hover:underline"
      >
        ← Back to Anounce
      </Link>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 mt-4">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          Edit Anounce
        </h1>

        <form action={editListing} className="flex flex-col gap-4">
          <input type="hidden" name="id" value={listing.id} />

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Title
            <input
              type="text"
              name="title"
              defaultValue={listing.title}
              placeholder="My new Anounce"
              required
              className="border border-slate-300 rounded-lg px-3 py-2 text-base font-normal
                                       focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Price
            <input
              type="text"
              name="price"
              defaultValue={listing.price}
              placeholder="the price..."
              required
              className="border border-slate-300 rounded-lg px-3 py-2 text-base font-normal
                                        focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Content
            <textarea
              name="content"
              defaultValue={listing.content}
              placeholder="Write your description here..."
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
