"use client";

import clsx from "clsx";
import { FileText, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Field, Loading, Page, inputClass } from "@/components/ui";
import { createBook } from "@/mock/api";
import type { Book } from "@/mock/types";

const MAX_MB = 50;

type Source = Book["source"];
const SOURCES: [Source, string][] = [["pdf", "Upload PDF"], ["topic", "Topic"], ["youtube", "YouTube link"]];

function isYouTube(link: string) {
  try {
    return /^(www\.|m\.)?(youtube\.com|youtu\.be)$/.test(new URL(link).hostname);
  } catch {
    return false;
  }
}

export default function NewBookPage() {
  const router = useRouter();
  const [source, setSource] = useState<Source>("pdf");
  const [file, setFile] = useState<File | null>(null);
  const [topic, setTopic] = useState("");
  const [link, setLink] = useState("");
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function chooseFile(next: File | undefined) {
    if (!next) return;
    const isPdf = next.name.toLowerCase().endsWith(".pdf");
    const problem = !isPdf ? "Please choose a PDF file." : next.size > MAX_MB * 1024 * 1024 ? `Please choose a file under ${MAX_MB} MB.` : "";
    setError(problem);
    setFile(problem ? null : next);
  }

  async function submit() {
    if (source === "youtube" && !isYouTube(link.trim())) {
      setError("Paste a full YouTube link.");
      return;
    }
    const title = source === "youtube" ? "YouTube course" : source === "pdf" ? file?.name.replace(/\.pdf$/i, "") : topic.trim();
    if (!title) {
      setError(source === "pdf" ? "Choose a PDF first." : "Write a topic first.");
      return;
    }
    setBusy(true);
    const id = await createBook({ title, source, prompt: prompt.trim() });
    router.replace(`/books/${id}/outline`);
  }

  if (busy) return <Loading text="Making your outline…" />;

  return (
    <Page title="New book" intro="We make an outline first. You check it before any lesson is written.">
      <form
        className="space-y-6"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div role="group" aria-label="Start from" className="inline-flex rounded-md border p-1">
          {SOURCES.map(([s, label]) => (
            <button
              key={s}
              type="button"
              aria-pressed={source === s}
              onClick={() => {
                setSource(s);
                setError("");
              }}
              className={clsx("min-h-9 rounded px-3 text-sm sm:px-4", source === s ? "bg-tint font-medium" : "text-soft hover:text-ink")}
            >
              {label}
            </button>
          ))}
        </div>

        {source === "youtube" && (
          <Field label="YouTube link" hint="In this demo the video is not opened.">
            <input value={link} onChange={(e) => setLink(e.target.value)} type="url" placeholder="https://www.youtube.com/watch?v=…" className={inputClass} />
          </Field>
        )}
        {source === "pdf" && (
          <label
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              chooseFile(e.dataTransfer.files[0]);
            }}
            className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed px-6 py-12 text-center hover:bg-panel has-focus-visible:outline-2 has-focus-visible:outline-brand"
          >
            {file ? <FileText className="size-6 text-brand" aria-hidden /> : <Upload className="size-6 text-soft" aria-hidden />}
            <span className="max-w-full break-words font-medium">{file ? file.name : "Choose a PDF or drop it here"}</span>
            <span className="text-sm text-soft">{file ? "Click to change" : `Up to ${MAX_MB} MB. In this demo the file is not read.`}</span>
            <input type="file" accept=".pdf,application/pdf" className="sr-only" onChange={(e) => chooseFile(e.target.files?.[0])} />
          </label>
        )}
        {source === "topic" && (
          <Field label="Topic">
            <input value={topic} onChange={(e) => setTopic(e.target.value)} maxLength={80} placeholder="AWS for beginners" className={inputClass} />
          </Field>
        )}

        <Field label="Instructions (optional)" hint="Tell us what to focus on.">
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3} maxLength={500} placeholder="Keep it short. I have an exam next week." className={inputClass} />
        </Field>

        {error && <p role="alert" className="text-sm text-bad">{error}</p>}
        <Button type="submit">Make outline</Button>
      </form>
    </Page>
  );
}
