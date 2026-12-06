"use client";

import {
  MegaMenu,
  MegaMenuAside,
  MegaMenuCard,
} from "@/components/layout/mega-menu";
import type { ProductLink } from "@/data/navigation";

type ProductMenuProps = {
  products: ProductLink[];
  viewAllHref: string;
  pricingHref: string;
  labels: {
    trigger: string;
    viewAll: string;
    moreOnTheWay: string;
    title: string;
    intro: string;
    explore: string;
    open: string;
    seePricing: string;
  };
};

export function ProductMenu({
  products,
  viewAllHref,
  pricingHref,
  labels,
}: ProductMenuProps) {
  return (
    <MegaMenu trigger={labels.trigger}>
      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_15rem] gap-4 xl:grid-cols-[repeat(3,minmax(0,1fr))_17rem]">
        {products.map((product) => (
          <MegaMenuCard
            key={product.href}
            href={product.href}
            external={product.external}
            image={product.image}
            tint={product.tint}
            title={product.label}
            badge={{
              label: product.tierLabel,
              tone: product.tier === "pro" ? "dark" : "green",
            }}
            description={product.description}
            action={product.external ? labels.open : labels.explore}
          />
        ))}
        <MegaMenuAside
          title={labels.title}
          intro={labels.intro}
          links={[
            { href: viewAllHref, label: labels.viewAll },
            { href: pricingHref, label: labels.seePricing },
          ]}
          note={labels.moreOnTheWay}
        />
      </div>
    </MegaMenu>
  );
}
