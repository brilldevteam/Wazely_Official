import Image from "next/image";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { uuidPattern } from "@/lib/blog/config";

/**
 * Article renderer, used by the public page and the admin preview.
 *
 * Safety: markdown becomes React elements, never raw HTML (raw HTML in the
 * source is dropped). Link and image addresses go through allow-lists below,
 * so javascript:, data: and similar schemes can never reach the page. Images
 * are limited to ones uploaded through the admin (/media/<uuid>), which also
 * means no third-party tracking pixels.
 */
const SAFE_LINK_PROTOCOLS = ["https:", "http:", "mailto:", "tel:"];
const MEDIA_PATH = /^\/media\/([0-9a-f-]{36})$/i;

function safeLink(value: string): string | null {
  const href = value.trim();
  if (href.startsWith("#")) return href;
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  try {
    return SAFE_LINK_PROTOCOLS.includes(new URL(href).protocol) ? href : null;
  } catch {
    return null;
  }
}

function safeImage(value: string): string | null {
  const match = MEDIA_PATH.exec(value.trim());
  return match && uuidPattern.test(match[1]) ? value.trim() : null;
}

const heading = "text-navy scroll-mt-28 font-semibold tracking-[-.03em] text-balance";

const components: Components = {
  // The page title is the only H1, so a "#" in the article becomes an H2.
  h1: ({ children }) => (
    <h2 className={`${heading} mt-14 text-3xl leading-tight sm:text-4xl`}>{children}</h2>
  ),
  h2: ({ children }) => (
    <h2 className={`${heading} mt-14 text-3xl leading-tight sm:text-4xl`}>{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className={`${heading} mt-10 text-2xl leading-snug`}>{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className={`${heading} mt-8 text-xl leading-snug`}>{children}</h4>
  ),
  h5: ({ children }) => (
    <h4 className={`${heading} mt-8 text-xl leading-snug`}>{children}</h4>
  ),
  h6: ({ children }) => (
    <h4 className={`${heading} mt-8 text-xl leading-snug`}>{children}</h4>
  ),
  p: ({ children }) => <p className="mt-6 text-lg leading-8 text-slate-700">{children}</p>,
  ul: ({ children }) => (
    <ul className="mt-6 list-disc space-y-2 ps-6 text-lg leading-8 text-slate-700 marker:text-cyan-600">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-6 list-decimal space-y-2 ps-6 text-lg leading-8 text-slate-700 marker:font-semibold marker:text-cyan-700">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="text-navy mt-8 border-s-4 border-cyan-500 ps-6 text-xl leading-9 font-medium">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-12 border-slate-200" />,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  code: ({ children }) => (
    <code
      dir="ltr"
      className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[.9em] text-slate-800"
    >
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre
      dir="ltr"
      className="mt-6 overflow-x-auto rounded-2xl bg-slate-900 p-5 text-sm leading-7 text-slate-100 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit"
    >
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="mt-8 overflow-x-auto">
      <table className="w-full border-collapse text-start text-base text-slate-700">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="text-navy border-b border-slate-300 px-3 py-2 text-start font-semibold">
      {children}
    </th>
  ),
  td: ({ children }) => <td className="border-b border-slate-200 px-3 py-2">{children}</td>,
  a: ({ href, children }) => {
    const safe = href ? safeLink(href) : null;
    if (!safe) return <>{children}</>;
    const external = !safe.startsWith("/") && !safe.startsWith("#");
    return (
      <a
        href={safe}
        className="font-medium text-cyan-700 underline decoration-cyan-700/40 underline-offset-4 transition-colors hover:decoration-cyan-700 dark:text-cyan-300"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
  img: ({ src, alt }) => {
    const safe = typeof src === "string" ? safeImage(src) : null;
    if (!safe) return null;
    return (
      <span className="mt-10 block">
        <Image
          src={safe}
          alt={alt ?? ""}
          width={1400}
          height={800}
          sizes="(min-width: 768px) 768px, 100vw"
          className="h-auto w-full rounded-2xl border border-slate-200"
        />
        {alt ? (
          <span className="mt-3 block text-center text-sm text-slate-500">{alt}</span>
        ) : null}
      </span>
    );
  },
};

export function PostBody({ markdown }: { markdown: string }) {
  return (
    <div className="[&>:first-child]:mt-0">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={components}
        skipHtml
        urlTransform={(url, key) =>
          key === "src" ? safeImage(url) : safeLink(url)
        }
      >
        {markdown}
      </Markdown>
    </div>
  );
}
