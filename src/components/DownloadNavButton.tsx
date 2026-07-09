"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { DownloadModal } from "@/components/DownloadModal";

type Props = {
  className: string;
  children?: ReactNode;
};

export function DownloadNavButton({
  className,
  children = "Download",
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>
      <DownloadModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
