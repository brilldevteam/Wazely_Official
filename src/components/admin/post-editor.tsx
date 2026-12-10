"use client";

import Link from "next/link";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { savePostAction, type FormState } from "@/app/admin/actions";
import { PostBody } from "@/components/blog/post-body";
import { slugify } from "@/lib/blog/slugify";

import {
  card,
  Field,
  Icon,
  inputClass,
  Notice,
  primaryButton,
  secondaryButton,
  StatusBadge,
  type IconName,
} from "./ui";

export type EditorPost = {
  id: string | null;
  language: "en" | "ar";
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  coverMediaId: string | null;
  coverAlt: string;
  categories: string;
  authorName: string;
  seoTitle: string;
  seoDescription: string;
  translationOf: string;
  publishedAt: string;
  status: "draft" | "published";
};

type Candidate = { id: string; title: string; language: "en" | "ar" };

const initial: FormState = {};

async function uploadImage(file: File): Promise<{ id: string; url: string }> {
  const body = new FormData();
  body.append("file", file);
  const response = await fetch("/api/admin/media", { method: "POST", body });
  const data = (await response.json().catch(() => ({}))) as { id?: string; url?: string; error?: string };
  if (!response.ok || !data.id || !data.url) {
    throw new Error(data.error ?? "Upload failed.");
  }
  return { id: data.id, url: data.url };
}

export function PostEditor({
  post,
  candidates,
  saved,
  danger,
}: {
  post: EditorPost;
  candidates: Candidate[];
  saved?: string;
  /** Server-rendered delete form (existing posts only). */
  danger?: ReactNode;
}) {
  const [state, formAction, pending] = useActionState(savePostAction, initial);
  const [language, setLanguage] = useState(post.language);
  const [title, setTitle] = useState(post.title);
  const [slug, setSlug] = useState(post.slug);
  const [slugTouched, setSlugTouched] = useState(post.id !== null);
  const [excerpt, setExcerpt] = useState(post.excerpt);
  const [body, setBody] = useState(post.body);
  const [preview, setPreview] = useState(false);
  const [seoTitle, setSeoTitle] = useState(post.seoTitle);
  const [seoDescription, setSeoDescription] = useState(post.seoDescription);
  const dirty = useRef(false);
  const [coverId, setCoverId] = useState(post.coverMediaId);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const bodyImageRef = useRef<HTMLInputElement>(null);

  const errors = state.fieldErrors ?? {};
  const dir = language === "ar" ? "rtl" : "ltr";

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (dirty.current) event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  // A failed save keeps the editor open, so the edits are still unsaved.
  useEffect(() => {
    if (state.error || state.fieldErrors) dirty.current = true;
  }, [state]);

  // Submitted by hand (not through the form's action attribute) so React does
  // not reset the fields after a failed save: the editor keeps what was typed.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dirty.current = false;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const data = new FormData(event.currentTarget, submitter);
    startTransition(() => formAction(data));
  }

  function wrapSelection(before: string, after = before, placeholder = "text") {
    const area = bodyRef.current;
    if (!area) return;
    const { selectionStart: start, selectionEnd: end } = area;
    const selected = body.slice(start, end) || placeholder;
    const next = body.slice(0, start) + before + selected + after + body.slice(end);
    setBody(next);
    requestAnimationFrame(() => {
      area.focus();
      area.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  }

  function prefixLines(prefix: string) {
    const area = bodyRef.current;
    if (!area) return;
    const { selectionStart: start, selectionEnd: end } = area;
    const lineStart = body.lastIndexOf("\n", start - 1) + 1;
    const block = body.slice(lineStart, end) || "text";
    const prefixed = block
      .split("\n")
      .map((line) => prefix + line)
      .join("\n");
    setBody(body.slice(0, lineStart) + prefixed + body.slice(end));
    requestAnimationFrame(() => area.focus());
  }

  function insertAtCursor(text: string) {
    const area = bodyRef.current;
    const at = area?.selectionStart ?? body.length;
    setBody(body.slice(0, at) + text + body.slice(at));
  }

  async function onCoverChosen(file: File | undefined) {
    if (!file) return;
    setUploadError(null);
    setUploading(true);
    try {
      setCoverId((await uploadImage(file)).id);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function onBodyImageChosen(file: File | undefined) {
    if (!file) return;
    setUploadError(null);
    setUploading(true);
    try {
      const { url } = await uploadImage(file);
      insertAtCursor(`\n\n![Describe this image](${url})\n\n`);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (bodyImageRef.current) bodyImageRef.current.value = "";
    }
  }

  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.round(words / 220));
  const publicBase = language === "ar" ? "wazely.io/ar/blog/" : "wazely.io/blog/";
  const isPublished = post.status === "published";
  const busy = pending || uploading;

  const tool =
    "grid size-8 place-items-center rounded-md text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:outline-none";
  const tools: { icon: IconName; label: string }[] = [
    { icon: "heading", label: "Heading 2" },
    { icon: "bold", label: "Bold" },
    { icon: "italic", label: "Italic" },
    { icon: "link", label: "Link" },
    { icon: "list", label: "Bulleted list" },
    { icon: "listOrdered", label: "Numbered list" },
    { icon: "quote", label: "Quote" },
  ];

  function runTool(label: string) {
    if (label === "Heading 2") prefixLines("## ");
    else if (label === "Bold") wrapSelection("**");
    else if (label === "Italic") wrapSelection("*");
    else if (label === "Link") wrapSelection("[", "](https://)", "link text");
    else if (label === "Bulleted list") prefixLines("- ");
    else if (label === "Numbered list") prefixLines("1. ");
    else if (label === "Quote") prefixLines("> ");
  }

  const errorText = (message?: string) =>
    message ? (
      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red-700">
        <Icon name="alert" className="size-3.5" />
        {message}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} onChange={() => (dirty.current = true)} className="pb-24">
      {post.id ? <input type="hidden" name="id" value={post.id} /> : null}
      <input type="hidden" name="coverMediaId" value={coverId ?? ""} />

      {/* Sticky action bar */}
      <div className="sticky top-14 z-20 -mx-4 -mt-8 mb-6 lg:-mt-10 border-b border-slate-200 bg-slate-50/90 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:top-0">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-slate-600 hover:bg-slate-200/60 hover:text-slate-900"
            >
              <span aria-hidden="true">←</span> Posts
            </Link>
            <span className="hidden h-5 w-px bg-slate-300 sm:block" />
            <span className="hidden truncate text-sm font-medium text-slate-900 sm:block sm:max-w-xs">
              {post.id ? "Edit post" : "New post"}
            </span>
            <StatusBadge state={isPublished ? "live" : "draft"} />
          </div>
          <div className="flex items-center gap-2">
            <button type="submit" name="intent" value="draft" disabled={busy} className={secondaryButton}>
              {isPublished ? "Unpublish" : "Save draft"}
            </button>
            <button type="submit" name="intent" value="publish" disabled={busy} className={primaryButton}>
              {pending ? "Saving…" : isPublished ? "Update" : "Publish"}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {saved === "publish" ? <Notice tone="success">Saved and published. The page is live on the website.</Notice> : null}
        {saved === "draft" ? <Notice tone="success">Saved as a draft. It is not visible on the website.</Notice> : null}
        {state.error ? <Notice tone="error">{state.error}</Notice> : null}
        {uploadError ? <Notice tone="error">{uploadError}</Notice> : null}
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* ---------------- Main column ---------------- */}
        <div className="space-y-6">
          <section className={`${card} p-5 sm:p-6`}>
            <label htmlFor="title" className="sr-only">
              Title
            </label>
            <input
              id="title"
              name="title"
              required
              maxLength={120}
              value={title}
              dir={dir}
              placeholder="Post title"
              onChange={(event) => {
                setTitle(event.target.value);
                if (!slugTouched) setSlug(slugify(event.target.value));
              }}
              className="w-full border-0 bg-transparent p-0 text-2xl font-semibold tracking-[-.02em] text-slate-900 placeholder:text-slate-300 focus:ring-0 focus:outline-none sm:text-3xl"
            />
            {errorText(errors.title)}
            <div className="mt-1 text-end text-xs text-slate-400 tabular-nums">{title.length}/120</div>

            <div className="mt-4 flex items-center rounded-lg border border-slate-200 bg-slate-50 text-sm focus-within:border-cyan-600 focus-within:ring-4 focus-within:ring-cyan-500/15" dir="ltr">
              <span className="shrink-0 ps-3 text-slate-400 select-none">{publicBase}</span>
              <label htmlFor="slug" className="sr-only">
                URL slug
              </label>
              <input
                id="slug"
                name="slug"
                required
                maxLength={80}
                value={slug}
                onChange={(event) => {
                  setSlugTouched(true);
                  setSlug(event.target.value.toLowerCase());
                }}
                className="min-w-0 flex-1 border-0 bg-transparent py-2 pe-3 ps-0.5 text-slate-900 focus:ring-0 focus:outline-none"
              />
            </div>
            {errors.slug ? errorText(errors.slug) : <p className="mt-1.5 text-xs text-slate-500">English letters, numbers and dashes only. Avoid changing it after publishing.</p>}
          </section>

          <section className={`${card} p-5 sm:p-6`}>
            <Field
              label="Summary"
              htmlFor="excerpt"
              aside={`${excerpt.length}/160`}
              hint="Two sentences that answer the article's main question. Shown on Google and when shared. Aim for 120 to 160 characters."
              error={errors.excerpt}
            >
              <textarea
                id="excerpt"
                name="excerpt"
                required
                rows={3}
                maxLength={300}
                value={excerpt}
                dir={dir}
                onChange={(event) => setExcerpt(event.target.value)}
                className={inputClass}
              />
            </Field>
          </section>

          <section className={`${card} overflow-hidden`}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
              <div className="flex rounded-lg bg-slate-200/70 p-0.5 text-sm font-medium" role="group" aria-label="Editor mode">
                {(["Write", "Preview"] as const).map((mode) => {
                  const on = (mode === "Preview") === preview;
                  return (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setPreview(mode === "Preview")}
                      className={`h-8 rounded-md px-3.5 transition-colors ${on ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
              {!preview ? (
                <div className="flex items-center gap-0.5" role="toolbar" aria-label="Formatting">
                  {tools.map((item) => (
                    <button key={item.label} type="button" title={item.label} aria-label={item.label} onClick={() => runTool(item.label)} className={tool}>
                      <Icon name={item.icon} />
                    </button>
                  ))}
                  <label className={`${tool} cursor-pointer`} title="Insert image" aria-label="Insert image">
                    <Icon name={uploading ? "upload" : "image"} />
                    <input
                      ref={bodyImageRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      className="sr-only"
                      disabled={uploading}
                      onChange={(event) => onBodyImageChosen(event.target.files?.[0])}
                    />
                  </label>
                </div>
              ) : null}
            </div>

            {/* The textarea stays mounted (hidden) while previewing so nothing is lost. */}
            <textarea
              ref={bodyRef}
              id="body"
              name="body"
              required
              rows={24}
              maxLength={100000}
              value={body}
              dir={dir}
              placeholder={"Start writing…\n\nUse ## for section headings. Select text and use the toolbar to format it."}
              onChange={(event) => setBody(event.target.value)}
              className={`block w-full resize-y border-0 bg-white p-5 font-mono text-sm leading-7 text-slate-900 placeholder:text-slate-300 focus:ring-0 focus:outline-none ${preview ? "hidden" : ""}`}
              aria-label="Article body (Markdown)"
            />
            {preview ? (
              <div dir={dir} className="min-h-[24rem] p-6">
                {body.trim() ? <PostBody markdown={body} /> : <p className="text-slate-400">Nothing to preview yet.</p>}
              </div>
            ) : null}
            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-500">
              <span>{words.toLocaleString()} words · ~{minutes} min read</span>
              <span>Markdown supported</span>
            </div>
            {errors.body ? <div className="px-4 pb-3">{errorText(errors.body)}</div> : null}
          </section>
        </div>

        {/* ---------------- Sidebar ---------------- */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <section className={`${card} space-y-5 p-5`}>
            <h2 className="text-sm font-semibold text-slate-900">Publishing</h2>
            <Field label="Language" htmlFor="language" error={errors.language}>
              <select
                id="language"
                name="language"
                value={language}
                onChange={(event) => setLanguage(event.target.value as "en" | "ar")}
                className={inputClass}
              >
                <option value="en">English</option>
                <option value="ar">العربية (Arabic)</option>
              </select>
            </Field>
            <Field
              label="Publish date (Qatar time)"
              htmlFor="publishedAt"
              hint="Leave empty to publish immediately. A future date schedules it."
              error={errors.publishedAt}
            >
              <input id="publishedAt" name="publishedAt" type="datetime-local" defaultValue={post.publishedAt} className={inputClass} />
            </Field>
          </section>

          <section className={`${card} p-5`}>
            <h2 className="text-sm font-semibold text-slate-900">Cover image</h2>
            <p className="mt-1 text-xs text-slate-500">16:9, at least 1200 px. JPG, PNG, WebP or GIF, up to 5 MB.</p>
            <div className="mt-4">
              {coverId ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/media/${coverId}`} alt="Cover preview" className="aspect-video w-full rounded-lg border border-slate-200 object-cover" />
              ) : (
                <label className="flex aspect-video w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500 transition-colors hover:border-cyan-500 hover:bg-cyan-50/50 hover:text-cyan-800">
                  <Icon name="upload" className="size-5" />
                  <span className="font-medium">{uploading ? "Uploading…" : "Upload cover image"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="sr-only"
                    disabled={uploading}
                    onChange={(event) => onCoverChosen(event.target.files?.[0])}
                  />
                </label>
              )}
              {coverId ? (
                <div className="mt-3 flex gap-2">
                  <label className={`${secondaryButton} h-9 flex-1 cursor-pointer`}>
                    {uploading ? "Uploading…" : "Replace"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      className="sr-only"
                      disabled={uploading}
                      onChange={(event) => onCoverChosen(event.target.files?.[0])}
                    />
                  </label>
                  <button type="button" className={`${secondaryButton} h-9 flex-1`} onClick={() => setCoverId(null)}>
                    Remove
                  </button>
                </div>
              ) : null}
              {errorText(errors.coverMediaId)}
            </div>
            <div className="mt-4">
              <Field label="Alt text" htmlFor="coverAlt" hint="Describe the image for screen readers and search. Required with a cover." error={errors.coverAlt}>
                <input id="coverAlt" name="coverAlt" maxLength={160} defaultValue={post.coverAlt} dir={dir} className={inputClass} />
              </Field>
            </div>
          </section>

          <section className={`${card} space-y-5 p-5`}>
            <h2 className="text-sm font-semibold text-slate-900">Details</h2>
            <Field label="Topics" htmlFor="categories" hint="Up to 3, separated by commas. e.g. WhatsApp CRM, ERP" error={errors.categories}>
              <input id="categories" name="categories" defaultValue={post.categories} dir={dir} className={inputClass} />
            </Field>
            <Field label="Author name" htmlFor="authorName" hint="Leave empty to credit Wazely." error={errors.authorName}>
              <input id="authorName" name="authorName" maxLength={80} defaultValue={post.authorName} dir={dir} className={inputClass} />
            </Field>
            <Field label="Translation of" htmlFor="translationOf" hint="Link to the same article in the other language so Google shows the right version." error={errors.translationOf}>
              <select id="translationOf" name="translationOf" defaultValue={post.translationOf} className={inputClass}>
                <option value="">Not a translation</option>
                {candidates.filter((candidate) => candidate.language !== language).map((candidate) => (
                  <option key={candidate.id} value={candidate.id}>{candidate.title}</option>
                ))}
              </select>
            </Field>
          </section>

          <section className={`${card} space-y-5 p-5`}>
            <h2 className="text-sm font-semibold text-slate-900">Search appearance</h2>
            <div className="rounded-lg border border-slate-200 bg-white p-3.5" dir={dir}>
              <p className="truncate text-xs text-slate-500" dir="ltr">{publicBase}{slug || "your-post"}</p>
              <p className="mt-1 line-clamp-2 text-[17px] leading-snug text-[#1a0dab]">{seoTitle || title || "Post title"}</p>
              <p className="mt-1 line-clamp-3 text-[13px] leading-5 text-slate-600">{seoDescription || excerpt || "The summary appears here."}</p>
            </div>
            <Field label="SEO title" htmlFor="seoTitle" aside={`${(seoTitle || title).length}/60`} hint="Optional. Only if the Google title should differ from the headline." error={errors.seoTitle}>
              <input id="seoTitle" name="seoTitle" maxLength={70} value={seoTitle} dir={dir} onChange={(event) => setSeoTitle(event.target.value)} className={inputClass} />
            </Field>
            <Field label="SEO description" htmlFor="seoDescription" aside={`${(seoDescription || excerpt).length}/160`} hint="Optional. Only if it should differ from the summary." error={errors.seoDescription}>
              <textarea id="seoDescription" name="seoDescription" rows={3} maxLength={200} value={seoDescription} dir={dir} onChange={(event) => setSeoDescription(event.target.value)} className={inputClass} />
            </Field>
          </section>

          {danger ? (
            <section className={`${card} p-5`}>
              <h2 className="text-sm font-semibold text-slate-900">Danger zone</h2>
              <p className="mt-1 mb-4 text-xs text-slate-500">Deleting removes the post from the website for good.</p>
              {danger}
            </section>
          ) : null}
        </aside>
      </div>
    </form>
  );
}
