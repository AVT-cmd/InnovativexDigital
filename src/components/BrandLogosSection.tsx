"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Globe, Instagram } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CLIENTS, type ClientCategory } from "@/lib/site-data";

const FILTER_TABS: ClientCategory[] = [
  "All",
  "Food & Cafes",
  "Events & Venues",
  "Music & Creators",
  "Healthcare & Home",
  "Auto, Solar & Logistics",
];

export function BrandLogosSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ClientCategory>("All");

  const filteredClients =
    selectedCategory === "All"
      ? CLIENTS
      : CLIENTS.filter((client) => client.category === selectedCategory);

  return (
    <section id="our-clients" className="overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-[1180px] px-7">
        <Reveal>
          <div className="mx-auto mb-12 max-w-[680px] text-center">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[#eaf4ee] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-[#1B5E38]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#D4922A]" />
              <span>We Made Brands &middot; 180+ Happy Clients</span>
            </div>

            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.18] text-[#111111]">
              Brands We&apos;ve{" "}
              <span className="gradient-text">Worked With</span>
            </h2>

            <p className="mt-3.5 text-[1.02rem] leading-[1.78] text-[#6b7280]">
              Endless brands. Endless stories. Explore 21 featured partner
              brands across food, healthcare, hospitality, music, solar, auto
              detailing, and lifestyle.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Horizontal Infinite Marquee of All 21 Real Client Logos Matching Narrativex */}
      <div className="relative overflow-hidden py-3 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-[2] before:w-20 before:bg-gradient-to-r before:from-white before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-[2] after:w-20 after:bg-gradient-to-l after:from-white after:to-transparent sm:before:w-28 sm:after:w-28">
        <div className="animate-clients flex w-max gap-[18px] hover:[animation-play-state:paused]">
          {[...CLIENTS, ...CLIENTS].map((client, idx) => (
            <div
              key={`${client.id}-marquee-${idx}`}
              className="flex h-[138px] min-w-[220px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-[#e5e7eb] bg-white px-5 py-3 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B5E38] hover:bg-[#f4faf6] hover:shadow-[0_4px_18px_rgba(27,94,56,0.08)]"
            >
              <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-[#1B5E38]/20 bg-white shadow-sm">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="line-clamp-1 text-[0.82rem] font-bold leading-tight text-[#111111]">
                {client.name}
              </div>
              <div className="line-clamp-1 font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.04em] text-[#6b7280]">
                {client.industry}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 21-Client Portfolio Board ("We Made Brands") */}
      <div className="mx-auto mt-16 max-w-[1180px] px-7">
        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {FILTER_TABS.map((tab) => {
            const isActive = selectedCategory === tab;
            const count =
              tab === "All"
                ? CLIENTS.length
                : CLIENTS.filter((c) => c.category === tab).length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedCategory(tab)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-[#1B5E38] text-white shadow-[0_4px_12px_rgba(27,94,56,0.22)]"
                    : "border border-[#e5e7eb] bg-[#f7f8f6] text-[#444444] hover:border-[#1B5E38] hover:bg-[#eaf4ee] hover:text-[#1B5E38]"
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white text-[#1B5E38]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 21-Client Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              className="group flex flex-col justify-between rounded-[20px] border-[1.5px] border-[#e5e7eb] bg-[#f7f8f6]/65 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#1B5E38] hover:bg-white hover:shadow-[0_12px_34px_rgba(27,94,56,0.10)]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1B5E38]">
                    {client.number}
                  </span>
                  <span className="rounded-full bg-[#eaf4ee] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[0.65rem] font-semibold uppercase tracking-[0.06em] text-[#1B5E38]">
                    {client.industry}
                  </span>
                </div>

                <div className="my-2 flex flex-col items-center rounded-2xl border border-[#e5e7eb] bg-white px-4 py-6">
                  <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-[#1B5E38]/25 bg-white shadow-[0_6px_18px_rgba(0,0,0,0.07)] transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={client.logo}
                      alt={`${client.name} client logo`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-[#111111]">
                  {client.name}
                </h3>
              </div>

              {/* Website & Instagram Links */}
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#e5e7eb] pt-3.5">
                {client.website && (
                  <a
                    href={client.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#1B5E38]/20 bg-[#eaf4ee] px-3 py-1.5 font-[family-name:var(--font-mono)] text-[0.7rem] font-semibold text-[#1B5E38] transition-colors hover:bg-[#1B5E38] hover:text-white"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>{client.websiteLabel || "Website"}</span>
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>
                )}

                {client.instagramUrl && client.instagramHandle && (
                  <a
                    href={client.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 font-[family-name:var(--font-mono)] text-[0.7rem] font-medium text-[#444444] transition-colors hover:border-[#D4922A] hover:bg-[#fdf3e3] hover:text-[#b87a22]"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span className="max-w-[160px] truncate">
                      {client.instagramHandle}
                    </span>
                  </a>
                )}

                {!client.website && !client.instagramUrl && (
                  <span className="font-[family-name:var(--font-mono)] text-[0.7rem] text-[#6b7280]">
                    Brand Identity &amp; Digital Presence Partner
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#1B5E38] bg-[#1B5E38] px-7 py-3.5 text-[0.9rem] font-semibold text-white shadow-[0_4px_14px_rgba(27,94,56,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#133f28]"
          >
            Build Your Brand With Us &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
