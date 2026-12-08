"use client";

import { useState, useEffect, useRef, useId } from "react";
import { FaShareAlt, FaFacebookF, FaEnvelope, FaLink } from "react-icons/fa";

type Props = {
  title?: string;
  url?: string;
};

export default function ShareButton({ title, url }: Props) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const finalUrl =
    url ?? (typeof window !== "undefined" ? window.location.href : "");
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    const text = finalUrl;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";

      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  const shareToFacebook = () => {
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(finalUrl)}`;
    window.open(shareUrl, "_blank", "width=600,height=400");
    setOpen(false);
  };

  const shareToEmail = () => {
    const mail = `mailto:?subject=${encodeURIComponent(title || "")}&body=${encodeURIComponent(finalUrl)}`;
    window.location.href = mail;
    setOpen(false);
  };

  // zamykanie klik poza
  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".share-root")) {
        setOpen(false);
      }
    };

    document.addEventListener("click", handle);
    return () => document.removeEventListener("click", handle);
  }, []);

  return (
    <div className="share-root" onKeyDown={(event) => {
      if (event.key !== "Escape" || !open) return;
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.focus();
    }}>
      <button
        type="button"
        ref={triggerRef}
        className="button button--outline-primary share-btn"
        aria-label="Udostępnij profil kota"
        aria-controls={open ? menuId : undefined}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
      >
        <FaShareAlt size={18} aria-hidden="true" />
      </button>

      {open && (
        <div
          id={menuId}
          className="share-dropdown popover-surface"
          onClick={(e) => e.stopPropagation()}
        >
          <button type="button" className="popover-item control-focus" onClick={copyLink}>
            <FaLink aria-hidden="true" />
            {copied ? "Skopiowano" : "Kopiuj link"}
          </button>

          <button type="button" className="popover-item control-focus" onClick={shareToFacebook}>
            <FaFacebookF aria-hidden="true" /> Facebook
          </button>

          <button type="button" className="popover-item control-focus" onClick={shareToEmail}>
            <FaEnvelope aria-hidden="true" /> Email
          </button>
        </div>
      )}
    </div>
  );
}
