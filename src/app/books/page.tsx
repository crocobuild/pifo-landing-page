import type { Metadata } from "next";

import BooksPage from "@/components/books/BooksPage";

export const metadata: Metadata = {
  title: "Books · PiFo",
  description:
    "Where pages lead to purpose. The reading list every product innovator should keep close.",
};

export default function Page() {
  return <BooksPage />;
}
