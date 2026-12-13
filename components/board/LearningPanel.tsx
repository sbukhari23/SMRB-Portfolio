import Image from "next/image";
import { withBase } from "@/lib/withBase";
import { certifications, books } from "@/content/profile";

export function LearningPanel() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-xs text-muted">always-learning/ · certifications</span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {certifications.map((cert) => (
            <a
              key={cert.credentialUrl}
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-line bg-white p-3 no-underline transition-colors duration-150 hover:bg-line-soft/40"
            >
              <span className="flex flex-none -space-x-2">
                <span className="relative h-7 w-7 overflow-hidden rounded-full border border-line bg-surface">
                  <Image src={withBase(cert.issuerLogo)} alt="" fill sizes="28px" className="object-cover" />
                </span>
                <span className="relative h-7 w-7 overflow-hidden rounded-full border border-line bg-surface">
                  <Image src={withBase(cert.platformLogo)} alt="" fill sizes="28px" className="object-cover" />
                </span>
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-ink">{cert.course}</span>
                <span className="text-xs text-muted">
                  {cert.issuer} · {cert.platform} · credential ↗
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-xs text-muted">currently reading/</span>
        <div className="flex flex-col gap-2 sm:flex-row">
          {books.map((book) => (
            <div key={book.title} className="flex flex-1 items-center gap-2.5 border border-line-soft bg-surface p-2.5">
              <span className="relative h-11 w-7 flex-none overflow-hidden bg-line-soft">
                <Image src={withBase(book.cover)} alt="" fill sizes="28px" className="object-cover" />
              </span>
              <span className="text-xs leading-snug">
                <em className="not-italic font-medium text-ink">{book.title}</em>
                <br />
                <span className="text-muted">{book.author}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
