import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2 className="title-section mt-12" {...props} />
  ),
  h3: (props) => (
    <h3 className="title-item mt-8" {...props} />
  ),
  p: (props) => (
    <p className="mt-4" {...props} />
  ),
  ul: (props) => (
    <ul
      className="mt-4 list-disc space-y-2 pl-6"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="mt-4 list-decimal space-y-2 pl-6"
      {...props}
    />
  ),
  a: (props) => (
    <a
      className="link"
      rel="noreferrer"
      target="_blank"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="mt-6 text-xl font-medium text-muted"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="rounded bg-[color:var(--accent-soft)] px-1.5 py-0.5 font-mono text-sm text-[color:var(--accent-strong)]"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="mt-6 overflow-x-auto rounded-lg bg-surface p-4 font-mono text-sm"
      {...props}
    />
  ),
};
