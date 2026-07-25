"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryItems } from "@/lib/data";
import { GalleryCard } from "@/components/ui/GalleryCard";
import { Modal } from "@/components/ui/Modal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export default function GalleryPage() {
  const [active, setActive] = useState<string | null>(null);
  const activeItem = galleryItems.find((g) => g.id === active);

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ label: "Gallery" }]} />
      <div className="mt-6 max-w-2xl">
        <span className="section-eyebrow">
          <span className="h-px w-6 bg-saffron-500" /> Moments from the Mountains
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-ink-800 dark:text-ink-50">
          Gallery
        </h1>
        <p className="mt-3 text-ink-500 dark:text-ink-300">
          Temples, trails and rivers — captured by our travellers and guides.
        </p>
      </div>

      <div className="mt-10 grid auto-rows-[14rem] grid-cols-1 gap-4 sm:grid-cols-3">
        {galleryItems.map((item, i) => (
          <GalleryCard key={item.id} item={item} index={i} onOpen={() => setActive(item.id)} />
        ))}
      </div>

      <Modal open={!!activeItem} onClose={() => setActive(null)} title={activeItem?.caption}>
        {activeItem && (
          <div className="relative h-80 w-full overflow-hidden rounded-2xl">
            <Image src={activeItem.src} alt={activeItem.caption} fill className="object-cover" />
          </div>
        )}
      </Modal>
    </div>
  );
}
