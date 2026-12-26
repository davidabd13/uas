"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Project } from "@/lib/data";

export function ZoomImage({ image }: { image: Project["image"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="zoom" onClick={() => dialog.current?.showModal()} aria-label="Enlarge the original dashboard">
        <Image {...image} alt={image.alt} sizes="(min-width: 1200px) 1120px, 94vw" />
      </button>
      <dialog ref={dialog} className="lightbox" aria-label="Original dashboard" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        <button type="button" className="button" onClick={() => dialog.current?.close()}>Close</button>
        <div><Image {...image} alt={image.alt} unoptimized /></div>
      </dialog>
    </>
  );
}
