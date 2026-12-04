import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import { Copy, Check } from "lucide-react";
import { useI18n } from "./i18n";

function CodeBlock({children, className, ...props}) {
  const {t}=useI18n();
  const [copied, setCopied] = useState(false);
  const code = String(children).replace(/\n$/, "");
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch { setCopied(false); }
  }
  return <div className="code-frame">
    <div className="code-toolbar"><span>{className?.replace("language-", "") || "code"}</span><button onClick={copyCode}><span>{copied ? <Check size={13}/> : <Copy size={13}/>}</span>{copied ? t("copied") : t("copy")}</button></div>
    <pre><code className={className} {...props}>{children}</code></pre>
  </div>;
}

export default function MarkdownArticle({source}) {
  return <div className="markdown-content">
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight, rehypeKatex, rehypeSlug]}
      components={{
        code({inline, className, children, ...props}) {
          return inline
            ? <code className="inline-code" {...props}>{children}</code>
            : <CodeBlock className={className}>{children}</CodeBlock>;
        },
        a({children, href, ...props}) { return <a href={href} target="_blank" rel="noreferrer" {...props}>{children}</a>; },
        img({src, alt}) { return <img className="markdown-image" src={src} alt={alt || ""}/>; },
        table({children}) { return <div className="table-scroll"><table>{children}</table></div>; }
      }}>
      {source}
    </ReactMarkdown>
  </div>;
}
