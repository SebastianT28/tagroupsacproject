"use client";

import { Button } from "@/components/ui/button";
import { WhatsAppOutlinedIcon } from "@/components/icons";
import { COMPANY_INFO } from "@/data/tagroup-home";

/**
 * High-visibility circular WhatsApp floating button anchored at bottom-right
 * (clear of bottom dev badges and mobile toolbars).
 * Redirects to +51 959 652 955 with TAGROUP's official greeting message.
 */
export function WhatsappFab() {
  return (
    <div className="fixed bottom-16 right-4 sm:bottom-18 sm:right-6 z-30">
      <div className="relative inline-flex items-center justify-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-status-verified/40 tg-pulse-ring"
        />
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="relative size-12 sm:size-14 rounded-full bg-status-verified text-success-foreground hover:bg-status-verified/90 hover:text-success-foreground shadow-xl tg-pressable"
        >
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp al +51 959 652 955"
          >
            <WhatsAppOutlinedIcon
              className="size-6 sm:size-8"
              aria-hidden="true"
            />
          </a>
        </Button>
      </div>
    </div>
  );
}
