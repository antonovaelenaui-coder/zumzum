import { useId, useRef, useState, type DragEvent, type ReactNode } from "react";
import { CircleAlert, File as FileIcon, Upload, X } from "lucide-react";
import { cn } from "../../lib/cn";

export interface FileUploadProps {
  label?: ReactNode;
  /** Formats and limits under the drop area, e.g. "PNG or JPG, up to 5 MB". */
  hint?: ReactNode;
  /** Error message for the whole field. Red border, icon, aria-invalid. */
  error?: ReactNode;
  /** Same as the native input: "image/*", ".pdf,.docx". */
  accept?: string;
  multiple?: boolean;
  /** Files bigger than this (bytes) are rejected with a message. */
  maxSize?: number;
  disabled?: boolean;
  /** Form field name. */
  name?: string;
  /** Controlled file list. */
  files?: File[];
  onFilesChange?: (files: File[]) => void;
  className?: string;
}

export function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 ** 2) return `${(n / 1024).toFixed(n < 10 * 1024 ? 1 : 0)} KB`;
  return `${(n / 1024 ** 2).toFixed(1)} MB`;
}

function matches(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(",").map((a) => a.trim().toLowerCase()).some((a) =>
    a.startsWith(".") ? file.name.toLowerCase().endsWith(a)
      : a.endsWith("/*") ? file.type.startsWith(a.slice(0, -1))
      : file.type === a,
  );
}

/**
 * Picks files by click or drag and drop, and lists them with a remove button.
 * It only collects files: sending them is up to the app (show a Progress while it uploads).
 */
export function FileUpload({
  label, hint, error, accept, multiple = false, maxSize, disabled, name, files, onFilesChange, className,
}: FileUploadProps) {
  const [inner, setInner] = useState<File[]>([]);
  const [rejected, setRejected] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const list = files ?? inner;
  const shownError = error ?? rejected;

  const setList = (next: File[]) => { if (files === undefined) setInner(next); onFilesChange?.(next); };

  const add = (incoming: File[]) => {
    const reasons = incoming.map((f) =>
      !matches(f, accept) ? `${f.name} isn't an accepted format.`
        : maxSize !== undefined && f.size > maxSize ? `${f.name} is bigger than ${formatBytes(maxSize)}.`
        : null,
    );
    const good = incoming.filter((_, i) => !reasons[i]);
    setRejected(reasons.filter(Boolean).join(" ") || null);
    if (good.length) setList(multiple ? [...list, ...good] : good.slice(0, 1));
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    if (!disabled) add(Array.from(e.dataTransfer.files));
  };

  return (
    <div className={cn("flex w-full flex-col gap-2", disabled && "opacity-40", className)}>
      {label && <label htmlFor={id} className="text-sm font-medium text-fg">{label}</label>}
      <div
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
        className={cn(
          "relative flex flex-col items-center gap-3 rounded-card border-2 border-dashed px-6 py-8 text-center",
          "transition-[background-color,border-color,box-shadow] duration-[var(--zz-duration-base)] ease-liquid",
          "has-focus-visible:[outline:var(--zz-border-width-focus)_solid_var(--zz-border-focus)] has-focus-visible:[outline-offset:3px]",
          shownError ? "border-line-error bg-surface-error"
            : over ? "border-line-primary bg-surface-neutral-hover shadow-glow-2"
            : "border-line-strong bg-surface-glass-strong",
          !disabled && !over && !shownError && "hover:border-line-hover hover:bg-surface-neutral-hover",
          disabled ? "cursor-not-allowed" : "cursor-pointer",
        )}
        onClick={() => !disabled && input.current?.click()}
      >
        <span aria-hidden className="grid size-12 place-items-center rounded-full bg-surface-neutral text-fg-subtle [&_svg]:size-5">
          <Upload />
        </span>
        <p className="m-0 text-sm text-fg-subtle">
          <span className="font-semibold text-fg">{over ? "Drop to add" : "Click to choose"}</span>
          <span className="max-md:hidden"> or drag {multiple ? "files" : "a file"} here</span>
        </p>
        {hint && <p id={`${id}-hint`} className="m-0 text-xs text-fg-subtle">{hint}</p>}
        <input
          ref={input}
          id={id}
          type="file"
          name={name}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-invalid={shownError ? true : undefined}
          aria-describedby={cn(hint ? `${id}-hint` : null, shownError ? `${id}-error` : null) || undefined}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => { add(Array.from(e.target.files ?? [])); e.target.value = ""; }}
          className="sr-only"
        />
      </div>

      {shownError && (
        <p id={`${id}-error`} role="alert" className="m-0 flex items-start gap-1 text-sm text-fg-error">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {shownError}
        </p>
      )}

      {list.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-2 p-0" aria-label="Chosen files">
          {list.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center gap-3 rounded-control border border-line bg-surface-raised py-1 pl-4 pr-1">
              <FileIcon aria-hidden className="size-4 shrink-0 text-fg-subtle" />
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-fg">{f.name}</span>
              <span className="shrink-0 font-mono text-xs tabular-nums text-fg-subtle">{formatBytes(f.size)}</span>
              <button
                type="button"
                aria-label={`Remove ${f.name}`}
                disabled={disabled}
                onClick={() => setList(list.filter((_, k) => k !== i))}
                className="grid size-11 shrink-0 place-items-center rounded-control text-fg-subtle transition-colors hover:bg-surface-neutral-hover hover:text-fg md:size-9 [&_svg]:size-4"
              >
                <X aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
