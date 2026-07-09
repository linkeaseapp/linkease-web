"use client";

import { useEffect } from "react";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import "@/styles/download-modal.css";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function DownloadModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="le-download-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="le-download-modal-title"
    >
      <button
        type="button"
        className="le-download-modal-backdrop"
        onClick={onClose}
        aria-label="Close download dialog"
      />

      <div className="le-download-modal-panel le-cta">
        <button
          type="button"
          className="le-download-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <h2 id="le-download-modal-title" className="le-h2 le-white">
          Ready to connect on the road?
        </h2>
        <p className="le-p">
          Download LinkEase and find worldschoolers, digital nomad families,
          backpacker families, sailing families and traveling families around
          the world.
        </p>
        <AppStoreButtons />
      </div>
    </div>
  );
}
