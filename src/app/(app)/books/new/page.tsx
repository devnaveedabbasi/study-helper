import { NewBookForm } from "@/components/books/new-book-form";
import { Page } from "@/components/ui";

export default function NewBookPage() {
  return (
    <Page title="New book" intro="We make an outline first. You check it before any lesson is written.">
      <NewBookForm />
    </Page>
  );
}
