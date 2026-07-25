"use client";

import { useState } from "react";
import { galleryItems } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryCard } from "@/components/ui/GalleryCard";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function GalleryPreview() {
  const [active, setActive] = useState<string | null>(null);
  const preview = galleryItems.slice(0, 6);
  const activeItem = galleryItems.find((g) => g.id === active);

  return (
    <section className="container py-20">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Moments from the Mountains"
          title="Gallery"
          description="A glimpse of the temples, trails and rivers our travellers have captured."
        />
        <Button href="/gallery" variant="ghost" icon={<ArrowRight className="h-4 w-4" />}>
          View full gallery
        </Button>
      </div>

      <div className="mt-10 grid auto-rows-[14rem] grid-cols-1 gap-4 sm:grid-cols-3">
        {preview.map((item, i) => (
          <GalleryCard key={item.id} item={item} index={i} onOpen={() => setActive(item.id)} />
        ))}
      </div>

      <Modal open={!!activeItem} onClose={() => setActive(null)} title={activeItem?.caption}>
        {activeItem && (
          <div className="relative h-72 w-full overflow-hidden rounded-2xl">
            <Image src={activeItem.src} alt={activeItem.caption} fill className="object-cover" />
          </div>
        )}
      </Modal>
    </section>
  );
}
