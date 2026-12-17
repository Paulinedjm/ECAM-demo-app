"use server";

import { db } from "@/db";
import { ListingsTable } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
//import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type Listings = typeof ListingsTable.$inferSelect;

export async function getListings() {
  return db.select().from(ListingsTable).orderBy(desc(ListingsTable.createdAt));
}

export async function getListing(id: number) {
  const [Listing] = await db
    .select()
    .from(ListingsTable)
    .where(eq(ListingsTable.id, id));
  return Listing;
}

export async function createListing(form: FormData) {
  const title = form.get("title")?.toString();
  const price = form.get("price")?.toString();
  const content = form.get("content")?.toString();
  if (title && price && content) {
    await db.insert(ListingsTable).values({ title, price, content });
  }
  //redirect((await headers()).get("referer") ?? "/listings");
  redirect("/listings");
}

export async function editListing(form: FormData) {
  const id = Number(form.get("id"));
  const title = form.get("title")?.toString();
  const price = form.get("price")?.toString();
  const content = form.get("content")?.toString();

  if (title && price && content) {
    await db
      .update(ListingsTable)
      .set({ title, price, content })
      .where(eq(ListingsTable.id, id));
  }
  //redirect((await headers()).get("referer") ?? "/listings");
  redirect("/listings");
}

export async function deleteListing(id: number) {
  await db.delete(ListingsTable).where(eq(ListingsTable.id, id));
  // redirect((await headers()).get("referer") ?? "/listings");
  redirect("/listings");
}
