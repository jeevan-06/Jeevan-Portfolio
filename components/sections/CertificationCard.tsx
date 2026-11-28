"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Database, Cpu, Code2, Globe } from "lucide-react";
import styles from "./CertificationsSection.module.css";

export interface CertificationItem {
  id: string;
  number: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: string;
  image?: string;
  isBadge?: boolean;
  verifyUrl: string;
  credentialId?: string;
  description?: string;
  placeholderKind?: "mongodb" | "ibm";
}

function IssuerPlaceholder({ kind }: { kind: "mongodb" | "ibm" }) {
  if (kind === "mongodb") {
    return (
      <div className={styles.placeholderWrap}>
        <div className={styles.placeholderBadge}>
          <Database size={26} strokeWidth={1.6} />
        </div>
        <span className={styles.placeholderIssuer}>MongoDB University</span>
        <span className={styles.placeholderSub}>Credly Verified Skill Badge</span>
      </div>
    );
  }
  return (
    <div className={styles.placeholderWrap}>
      <div className={styles.placeholderBadge}>
        <Cpu size={26} strokeWidth={1.6} />
      </div>
      <span className={styles.placeholderIssuer}>IBM SkillsBuild</span>
      <span className={styles.placeholderSub}>Credly Verified Credential</span>
    </div>
  );
}

function IssuerSmallIcon({ issuer }: { issuer: string }) {
  if (issuer.includes("MongoDB")) return <Database size={13} />;
  if (issuer.includes("IBM") || issuer.includes("Anthropic")) return <Cpu size={13} />;
  if (issuer.includes("HackerRank")) return <Code2 size={13} />;
  return <Globe size={13} />;
}

interface CertificationCardProps {
  item: CertificationItem;
  onSelect: (item: CertificationItem) => void;
}

export default function CertificationCard({ item, onSelect }: CertificationCardProps) {
  return (
    <article className={styles.card} data-cert-card="true">
      <button
        type="button"
        onClick={() => onSelect(item)}
        className={styles.cardButton}
        aria-label={`Preview ${item.title} certificate from ${item.issuer}`}
      >
        <div className={`${styles.thumbWrap} ${item.isBadge ? styles.thumbWrapBadge : ""}`}>
          {item.image ? (
            <Image
              src={item.image}
              alt={`${item.title} — ${item.issuer}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={item.isBadge ? styles.thumbImgBadge : styles.thumbImg}
            />
          ) : (
            <IssuerPlaceholder kind={item.placeholderKind ?? "mongodb"} />
          )}
        </div>

        <div className={styles.cardBody}>
          <div className={styles.cardMetaTop}>
            <span className={styles.categoryTag}>{item.category}</span>
            <ArrowUpRight size={16} className={styles.cardArrow} aria-hidden="true" />
          </div>

          <h3 className={styles.cardTitle}>{item.title}</h3>

          <div className={styles.cardFooter}>
            <span className={styles.issuerRow}>
              <IssuerSmallIcon issuer={item.issuer} />
              {item.issuer}
            </span>
            <span className={styles.issueDate}>{item.issueDate}</span>
          </div>
        </div>
      </button>
    </article>
  );
}
