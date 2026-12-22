import { Download } from "lucide-react";

export function ProductIfuLink({
  href,
  className,
}: {
  href: string;
  className: string;
}) {
  if (!href) return null;

  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      Download IFU <Download className="i" aria-hidden="true" />
    </a>
  );
}
