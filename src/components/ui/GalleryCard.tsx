"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play, ZoomIn } from "lucide-react";
import type { GalleryItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function GalleryCard({
  item,
  onOpen,
  index = 0,
}: {
  item: GalleryItem;
  onOpen: () => void;
  index?: number;
}) {
  return (
    <motion.button
      onClick={onOpen}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 5) * 0.06 }}
      className={cn(
        "group relative block w-full overflow-hidden rounded-3xl",
        item.span === "row-span-2" ? "h-full min-h-[20rem]" : "h-56",
        item.span === "col-span-2" && "sm:col-span-2"
      )}
    >
      <Image
        src={item.src}
        alt={item.caption}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <span className="flex items-center gap-1.5 text-sm font-heading font-semibold text-white">
          {item.type === "video" ? <Play className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
          {item.caption}
        </span>
      </div>
      {item.type === "video" && (
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink-800">
          <Play className="h-4 w-4 fill-current" />
        </span>
      )}
    </motion.button>
  );
}
