import { FileText, Upload } from "lucide-react";
import { MAX_PDF_BYTES, MAX_PDF_MB } from "@/shared/constants";

export function pdfProblem(file: File): string {
  if (!file.name.toLowerCase().endsWith(".pdf")) return "Please choose a PDF file.";
  return file.size > MAX_PDF_BYTES ? `Please choose a file under ${MAX_PDF_MB} MB.` : "";
}

export function PdfPicker({ file, onPick }: { file: File | null; onPick: (file: File) => void }) {
  const pick = (files: FileList | null) => files?.[0] && onPick(files[0]);
  const Icon = file ? FileText : Upload;
  return (
    <label
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        pick(e.dataTransfer.files);
      }}
      className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed px-6 py-12 text-center hover:bg-panel has-focus-visible:outline-2 has-focus-visible:outline-brand"
    >
      <Icon className={file ? "size-6 text-brand" : "size-6 text-soft"} aria-hidden />
      <span className="max-w-full break-words font-medium">{file ? file.name : "Choose a PDF or drop it here"}</span>
      <span className="text-sm text-soft">{file ? "Click to change" : `Up to ${MAX_PDF_MB} MB, with text we can read. Only you can see it.`}</span>
      <input type="file" accept=".pdf,application/pdf" className="sr-only" onChange={(e) => pick(e.target.files)} />
    </label>
  );
}
