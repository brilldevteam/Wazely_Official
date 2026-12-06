import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Button, type ButtonProps } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { flipInRtl } from "@/lib/utils";

type BookDemoButtonProps = Pick<ButtonProps, "className" | "size" | "variant">;

type BookDemoLinkProps = BookDemoButtonProps & {
  href?: string;
  /** Localized button text. Defaults to the English label. */
  label?: string;
};

export function BookDemoButton({
  className,
  size = "lg",
  variant = "gradient",
  href = siteConfig.demoUrl,
  label = "Try the demo",
}: BookDemoLinkProps) {
  return (
    <Button asChild className={className} size={size} variant={variant}>
      <Link href={href}>
        {label}{" "}
        <ArrowUpRight aria-hidden="true" size={18} className={flipInRtl} />
      </Link>
    </Button>
  );
}
