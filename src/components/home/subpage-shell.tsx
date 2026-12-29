"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRightOutlinedIcon } from "@/components/icons";
import {
  CorporateLegalModal,
  type CorporateLegalTab,
} from "./corporate-legal-modal";
import { QuoteModal } from "./quote-modal";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { WhatsappFab } from "./whatsapp-fab";

interface SubpageShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function SubpageShell({ title, description, children }: SubpageShellProps) {
  const [quoteOpen, setQuoteOpen] = React.useState(false);
  const [quoteService, setQuoteService] = React.useState("combustibles");
  const [legalOpen, setLegalOpen] = React.useState(false);
  const [legalTab, setLegalTab] = React.useState<CorporateLegalTab>("compliance");

  const openQuote = (service = "combustibles") => {
    setQuoteService(service);
    setQuoteOpen(true);
  };

  const openLegal = (tab: CorporateLegalTab) => {
    setLegalTab(tab);
    setLegalOpen(true);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      <SiteHeader onOpenQuote={openQuote} />

      <main className="relative z-10 isolate flex-1">
        <section className="bg-muted border-b border-border py-12 sm:py-16">
          <div className="tg-container space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
              {description}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                type="button"
                onClick={() => openQuote("combustibles")}
                className="h-11 rounded-full px-6 font-semibold tg-pressable"
              >
                <span>Solicitar Cotización</span>
                <ArrowRightOutlinedIcon className="ml-2 size-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                asChild
                className="h-11 rounded-full px-5 tg-pressable"
              >
                <Link href="/">Volver al Inicio</Link>
              </Button>
            </div>
          </div>
        </section>

        <div className="tg-container py-12 sm:py-16">
          {children}
        </div>
      </main>

      <SiteFooter onOpenQuote={openQuote} onOpenLegal={openLegal} />
      <WhatsappFab />
      <QuoteModal open={quoteOpen} onOpenChange={setQuoteOpen} defaultService={quoteService} />
      <CorporateLegalModal
        open={legalOpen}
        onOpenChange={setLegalOpen}
        activeTab={legalTab}
        onTabChange={setLegalTab}
      />
    </div>
  );
}
