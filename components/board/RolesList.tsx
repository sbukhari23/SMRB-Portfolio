import Image from "next/image";
import { withBase } from "@/lib/withBase";
import { designExperience } from "@/content/profile";

export function RolesList() {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-xs text-muted">roles.md</span>
      <div className="flex flex-col gap-3 border border-line bg-white p-4">
        {designExperience.map((entry) => (
          <div key={entry.org} className="flex items-center gap-3">
            {entry.logo ? (
              <span className="relative h-8 w-8 flex-none overflow-hidden rounded-full border border-line bg-surface">
                <Image src={withBase(entry.logo)} alt="" fill sizes="32px" className="object-cover" />
              </span>
            ) : (
              <span className="h-8 w-8 flex-none rounded-full border border-line bg-surface" aria-hidden="true" />
            )}
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-ink">
                {entry.role} · {entry.org.replace(/\s*\(remote\)$/, "")}
              </span>
              <span className="text-xs text-muted">{entry.dates}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
