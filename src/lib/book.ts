"use server";

import { db } from "@/db";
import { booksTable } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type Book = typeof booksTable.$inferSelect;

export async function getBooks() {
  return db.select().from(booksTable).orderBy(desc(booksTable.createdAt));
}

export async function getBook(id: number) {
  const [book] = await db
    .select()
    .from(booksTable)
    .where(eq(booksTable.id, id));
  return book;
}

export async function createBook(form: FormData) {
  const title = form.get("title")?.toString();
  const author = form.get("author")?.toString();
  const content = form.get("content")?.toString();
  if (title && author && content) {
    await db.insert(booksTable).values({ title, author, content });
  }
  redirect((await headers()).get("referer") ?? "/books");
}

export async function editBook(form: FormData) {
  const id = Number(form.get("id"));
  const title = form.get("title")?.toString();
  const author = form.get("author")?.toString();
  const content = form.get("content")?.toString();

  if (title && author && content) {
    await db
      .update(booksTable)
      .set({ title, author, content })
      .where(eq(booksTable.id, id));
  }
  redirect((await headers()).get("referer") ?? "/books");
}

export async function deleteBook(id: number) {
  await db.delete(booksTable).where(eq(booksTable.id, id));
  redirect((await headers()).get("referer") ?? "/books");
}
