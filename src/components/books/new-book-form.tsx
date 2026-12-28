"use client";

import clsx from "clsx";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createBook, uploadPdf } from "@/lib/api-client";
import { MAX_VIDEO_HOURS } from "@/shared/constants";
import { useAction } from "@/lib/use-action";
import type { CreateBookInput } from "@/shared/inputs";
import type { SourceType } from "@/shared/types";
import { youtubeId } from "@/shared/youtube";
import { Button, ErrorText, Field, Loading, inputClass } from "../ui";
import { PdfPicker, pdfProblem } from "./pdf-picker";

const SOURCES: [SourceType, string][] = [["pdf", "Upload PDF"], ["topic", "Topic"], ["youtube", "YouTube link"]];

export function NewBookForm() {
  const router = useRouter();
  const [source, setSource] = useState<SourceType>("pdf");
  const [file, setFile] = useState<File | null>(null);
  const [topic, setTopic] = useState("");
  const [link, setLink] = useState("");
  const [prompt, setPrompt] = useState("");
  const [step, setStep] = useState("");

  /** Checks the form, uploads the file if there is one, and returns what the server needs. */
  async function prepare(): Promise<CreateBookInput> {
    const shared = { prompt: prompt.trim() };
    if (source === "topic") {
      if (topic.trim().length < 2) throw new Error("Write a topic first.");
      return { ...shared, source, title: topic.trim() };
    }
    if (source === "youtube") {
      if (!youtubeId(link)) throw new Error("Paste a full YouTube link.");
      return { ...shared, source, url: link.trim() };
    }
    if (!file) throw new Error("Choose a PDF first.");
    setStep("Uploading your book…");
    const publicId = await uploadPdf(file, (percent) => setStep(`Uploading your book… ${percent}%`));
    return { ...shared, source, title: file.name.replace(/\.pdf$/i, "").slice(0, 120).trim() || "My book", publicId };
  }

  const { run, busy, error, setError } = useAction(async () => {
    setStep("");
    const input = await prepare();
    setStep(source === "youtube" ? "Watching the video and making your outline… A long video can take a few minutes." : "Reading and making your outline… This can take a minute.");
    router.replace(`/books/${await createBook(input)}/outline`);
  });

  if (busy && step) return <Loading text={step} />;

  return (
    <form
      className="space-y-6"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        run();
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

      {source === "pdf" && (
        <PdfPicker
          file={file}
          onPick={(next) => {
            const problem = pdfProblem(next);
            setError(problem);
            setFile(problem ? null : next);
          }}
        />
      )}
      {source === "topic" && (
        <Field label="Topic">
          <input value={topic} onChange={(e) => setTopic(e.target.value)} maxLength={80} placeholder="AWS for beginners" className={inputClass} />
        </Field>
      )}
      {source === "youtube" && (
        <Field label="YouTube link" hint={`Public videos only, up to ${MAX_VIDEO_HOURS} hours.`}>
          <input value={link} onChange={(e) => setLink(e.target.value)} type="url" placeholder="https://www.youtube.com/watch?v=…" className={inputClass} />
        </Field>
      )}
      <Field label="Instructions (optional)" hint="Tell us what to focus on.">
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3} maxLength={500} placeholder="Keep it short. I have an exam next week." className={inputClass} />
      </Field>

      <ErrorText>{error}</ErrorText>
      <Button type="submit" busy={busy}>Make outline</Button>
    </form>
  );
}
