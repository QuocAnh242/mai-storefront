"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";

export function FooterCopyright() {
  return (
    <div className="border-t border-sky-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-center text-xs">
        <span className="text-[10px] text-sky-300/50">
          © 2026 MAI KIM TUYẾN. All rights reserved.
        </span>
        <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] text-sky-300/50">
          <Link
            href="/privacy-policy"
            className="hover:text-sky-200 transition-colors"
          >
            Chính sách bảo mật
          </Link>
          <span>·</span>
          <Link
            href="/return-policy"
            className="hover:text-sky-200 transition-colors"
          >
            Chính sách đổi trả
          </Link>
          <a
            href="https://www.dmca.com/Protection/Status.aspx?ID=68260e11-dd60-4da9-96e3-d332347577e2"
            target="_blank"
            rel="noopener noreferrer"
            title="DMCA.com Protection Status"
            className="dmca-badge inline-flex items-center opacity-90 hover:opacity-100 transition-opacity"
          >
            <Image
              src="https://images.dmca.com/Badges/dmca-badge-w250-5x1-07.png?ID=68260e11-dd60-4da9-96e3-d332347577e2"
              alt="DMCA.com Protection Status"
              width={125}
              height={25}
              unoptimized
              className="h-6 w-auto rounded-sm"
            />
          </a>
        </div>
      </div>
      <Script
        src="https://images.dmca.com/Badges/DMCABadgeHelper.min.js"
        strategy="lazyOnload"
      />
    </div>
  );
}
