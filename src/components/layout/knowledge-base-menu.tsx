"use client";

import {
  MegaMenu,
  MegaMenuAside,
  MegaMenuCard,
} from "@/components/layout/mega-menu";
import type { KnowledgeBaseLink } from "@/data/navigation";

type KnowledgeBaseMenuProps = {
  knowledgeBases: KnowledgeBaseLink[];
  viewAllHref: string;
  labels: {
    trigger: string;
    viewAll: string;
    title: string;
    intro: string;
    openGuides: string;
  };
};

export function KnowledgeBaseMenu({
  knowledgeBases,
  viewAllHref,
  labels,
}: KnowledgeBaseMenuProps) {
  return (
    <MegaMenu trigger={labels.trigger}>
      <div className="grid grid-cols-[repeat(2,minmax(0,1fr))_15rem] gap-4 xl:grid-cols-[repeat(2,minmax(0,1fr))_17rem]">
        {knowledgeBases.map((item) => (
          <MegaMenuCard
            key={item.href}
            href={item.href}
            external
            image={item.image}
            tint={item.tint}
            title={item.label}
            description={item.description}
            action={labels.openGuides}
          />
        ))}
        <MegaMenuAside
          title={labels.title}
          intro={labels.intro}
          links={[{ href: viewAllHref, label: labels.viewAll }]}
        />
      </div>
    </MegaMenu>
  );
}
