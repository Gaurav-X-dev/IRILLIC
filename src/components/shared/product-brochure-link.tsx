import { Download } from "lucide-react";
import { SmartLink } from "@/components/shared/smart-link";
import { downloadName } from "@/lib/download-name";

export function ProductBrochureLink({
  name,
  href,
  className,
}: {
  name: string;
  href: string;
  className: string;
}) {
  return (
    <SmartLink
      className={className}
      href={href}
      download={downloadName(`${name} Brochure`, href)}
    >
      Download brochure <Download className="i" aria-hidden="true" />
    </SmartLink>
  );
}
