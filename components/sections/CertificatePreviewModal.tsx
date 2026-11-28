"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { ExternalLink, X, ShieldCheck } from "lucide-react";
import type { CertificationItem } from "./CertificationCard";
import styles from "./CertificationsSection.module.css";

interface CertificatePreviewModalProps {
  cert: CertificationItem | null;
  onClose: () => void;
}

export default function CertificatePreviewModal({
  cert,
  onClose,
}: CertificatePreviewModalProps) {
  useEffect(() => {
    if (!cert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div
      className={styles.modalBackdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div
        className={styles.modalPanel}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={styles.modalClose}
          onClick={onClose}
          aria-label="Close certificate preview"
        >
          <X size={18} />
        </button>

        <div className={styles.modalImageArea}>
          {cert.image ? (
            <Image
              src={cert.image}
              alt={`${cert.title} certificate`}
              fill
              sizes="(max-width: 900px) 92vw, 820px"
              className={styles.modalImage}
            />
          ) : (
            <div className={styles.modalPlaceholder}>
              <ShieldCheck size={40} strokeWidth={1.5} />
              <div className={styles.modalPlaceholderTitle}>{cert.issuer}</div>
              <div className={styles.modalPlaceholderSub}>
                Verified Credential · Issued {cert.issueDate}
              </div>
            </div>
          )}
        </div>

        <div className={styles.modalFooter}>
          <div className={styles.modalInfo}>
            <span className={styles.modalCategory}>{cert.category}</span>
            <h3 id="cert-modal-title" className={styles.modalTitle}>
              {cert.title}
            </h3>
            <p className={styles.modalMeta}>
              {cert.issuer} · Issued {cert.issueDate}
              {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
            </p>
          </div>

          <a
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.modalVerifyBtn}
          >
            Verify Credential <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
