"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, CheckCircle2, Workflow } from "lucide-react";
import { CANVAS_WORKFLOWS } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";

export function GrowthCanvasSection() {
  const [activeWorkflowId, setActiveWorkflowId] = useState(
    CANVAS_WORKFLOWS[0].id
  );
  const [selectedNodeIndex, setSelectedNodeIndex] = useState(0);

  const activeWorkflow =
    CANVAS_WORKFLOWS.find((w) => w.id === activeWorkflowId) ??
    CANVAS_WORKFLOWS[0];
  const selectedNode =
    activeWorkflow.nodes[selectedNodeIndex] ?? activeWorkflow.nodes[0];

  const handleWorkflowChange = (id: string) => {
    setActiveWorkflowId(id);
    setSelectedNodeIndex(0);
  };

  return (
    <section
      id="canvas"
      className="relative border-t border-[#111315]/[0.07] bg-white py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#2DB563]/30 bg-[#ECF9F1] px-4 py-1.5">
              <Workflow className="h-3.5 w-3.5 text-[#1E8A49]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#1E8A49]">
                Interactive Growth Canvas
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-normal leading-[1.04] tracking-[-0.02em] text-[#111315] sm:text-6xl lg:text-[4.5rem]">
              From <em className="italic text-[#1E8A49]">strategy</em> to
              execution, wired as one system
              <span className="text-[#2DB563]">.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-[620px] text-base leading-relaxed text-[#52555A] sm:text-lg">
              Explore how Innovative X Digital connects research, creative
              production, web engineering, and paid distribution into repeatable
              pipelines—no cookie-cutter packages.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14 lg:mt-16">
          <div className="overflow-hidden rounded-[28px] border border-[#111315]/[0.09] bg-white shadow-[0_24px_70px_rgba(17,19,21,0.06)]">
            {/* Top Studio Toolbar */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#111315]/[0.08] bg-[#F7F9F8] px-5 py-4 lg:flex-row lg:items-center lg:px-7">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2DB563]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#111315]/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#111315]/10" />
                </div>
                <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#52555A]">
                  IXD // Workflow Canvas
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Agency growth workflows"
                className="flex flex-wrap gap-2"
              >
                {CANVAS_WORKFLOWS.map((workflow) => {
                  const isActive = workflow.id === activeWorkflow.id;
                  return (
                    <button
                      key={workflow.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleWorkflowChange(workflow.id)}
                      className={`rounded-full px-4 py-2 text-xs font-medium tracking-[-0.01em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DB563] sm:text-sm ${
                        isActive
                          ? "bg-[#2DB563] font-semibold text-white shadow-[0_6px_18px_rgba(45,181,99,0.28)]"
                          : "border border-[#111315]/12 bg-white text-[#52555A] hover:border-[#2DB563] hover:text-[#111315]"
                      }`}
                    >
                      {workflow.tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Light Dot-Grid Canvas Stage */}
            <div
              className="relative bg-[#FAFCFB] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(17, 19, 21, 0.11) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            >
              <div className="mb-10 flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#111315] sm:text-3xl">
                    {activeWorkflow.headline}
                  </h3>
                  <p className="mt-2 max-w-[600px] text-sm leading-relaxed text-[#52555A]">
                    {activeWorkflow.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#1E8A49]">
                  Click any node to inspect deliverables
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorkflow.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 1200 40"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-10 w-full -translate-y-1/2 lg:block"
                  >
                    <path
                      d="M 80 20 C 220 20, 260 6, 400 20 C 540 34, 620 20, 760 20 C 900 20, 960 6, 1120 20"
                      stroke="rgba(45, 181, 99, 0.55)"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                    />
                  </svg>

                  <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {activeWorkflow.nodes.map((node, index) => {
                      const isSelected = index === selectedNodeIndex;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedNodeIndex(index)}
                          className={`group relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DB563] ${
                            isSelected
                              ? "border-[#2DB563] bg-white shadow-[0_14px_36px_rgba(45,181,99,0.14)]"
                              : "border-[#111315]/[0.09] bg-white/95 hover:border-[#2DB563]/60 hover:shadow-md"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute -left-1.5 top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white lg:block ${
                              index === 0
                                ? "opacity-0"
                                : isSelected
                                  ? "bg-[#2DB563]"
                                  : "bg-[#2DB563]/60"
                            }`}
                          />
                          <span
                            aria-hidden="true"
                            className={`absolute -right-1.5 top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white lg:block ${
                              index === activeWorkflow.nodes.length - 1
                                ? "opacity-0"
                                : isSelected
                                  ? "bg-[#2DB563]"
                                  : "bg-[#2DB563]/60"
                            }`}
                          />

                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1E8A49]">
                                {node.step}
                              </span>
                              <span className="rounded-full border border-[#111315]/10 bg-[#F7F9F8] px-2.5 py-0.5 font-mono text-[10px] text-[#52555A]">
                                {node.type}
                              </span>
                            </div>

                            <h4 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.015em] text-[#111315]">
                              {node.label}
                            </h4>

                            <p className="mt-2.5 text-sm leading-relaxed text-[#52555A]">
                              {node.summary}
                            </p>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#111315]/[0.07] pt-4">
                            {node.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                                  isSelected
                                    ? "bg-[#ECF9F1] text-[#1E8A49]"
                                    : "bg-[#F3F5F4] text-[#52555A]"
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Inspector Bar */}
            <div className="flex flex-col justify-between gap-4 border-t border-[#111315]/[0.08] bg-[#F7F9F8] px-6 py-5 sm:flex-row sm:items-center lg:px-8">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2DB563]" />
                <span className="font-semibold text-[#111315]">
                  Active Node: {selectedNode.label}
                </span>
                <span className="hidden text-[#676767] sm:inline">—</span>
                <span className="text-[#52555A]">
                  {selectedNode.tags.join(" · ")}
                </span>
              </div>

              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#1E8A49] transition-colors hover:text-[#111315]"
              >
                <span>Build this pipeline for your brand</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
