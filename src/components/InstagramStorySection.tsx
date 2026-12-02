import Link from "next/link";
import { Layers, Play } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const INSTAGRAM_POSTS = [
  {
    id: "reel-1",
    type: "reel",
    label: "Brand Reel · 01",
    title: "Short-Form Storytelling",
    subtitle: "High-retention brand film & reel production",
    bg: "from-[#1E8A49] to-[#2DB563]",
    tall: true,
  },
  {
    id: "post-2",
    type: "carousel",
    label: "Campaign · 02",
    title: "Hospitality & F&B",
    subtitle: "Commercial shoots & local growth campaigns",
    bg: "from-[#156C38] to-[#1E8A49]",
    tall: false,
  },
  {
    id: "reel-3",
    type: "reel",
    label: "Creator Reel · 03",
    title: "Behind The Camera",
    subtitle: "Studio workflow & creator mentorship",
    bg: "from-[#2DB563] to-[#3CD076]",
    tall: false,
  },
  {
    id: "post-4",
    type: "carousel",
    label: "Growth Story · 04",
    title: "Fashion & D2C Growth",
    subtitle: "Identity, reels, and audience velocity",
    bg: "from-[#1B7A41] to-[#2DB563]",
    tall: true,
  },
] as const;

export function InstagramStorySection() {
  return (
    <section className="relative border-t border-[#111315]/[0.07] bg-[#F4FAF6] py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Stay Connected / Follow Our Story */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF7EF] px-4 py-1.5 border border-[#2DB563]/20">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1E8A49]">
                  Stay Connected
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-[#111315] sm:text-5xl">
                Follow Our <span className="text-[#1E8A49]">Story</span>
              </h2>

              <p className="mt-5 max-w-[440px] text-base leading-relaxed text-[#52555A]">
                Behind the work, the wins, and the words — it all lives on our
                social channels. Join the community building the future of
                creative media and digital growth.
              </p>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#1E8A49] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(30,138,73,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2DB563]"
                >
                  <span>Follow Innovate X Digital</span>
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Staggered 2-Column Reels / Posts Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {INSTAGRAM_POSTS.map((post, idx) => (
                <Reveal key={post.id} delay={0.06 * idx}>
                  <div
                    className={`group relative overflow-hidden rounded-2xl border border-[#111315]/[0.08] bg-gradient-to-br ${post.bg} p-6 text-white shadow-md transition-transform duration-300 hover:-translate-y-1 ${
                      post.tall ? "aspect-[4/5]" : "aspect-[4/4]"
                    } flex flex-col justify-between`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                        {post.label}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
                        {post.type === "reel" ? (
                          <Play className="ml-0.5 h-4 w-4 fill-white" />
                        ) : (
                          <Layers className="h-4 w-4" />
                        )}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-[family-name:var(--font-serif)] text-xl font-bold leading-tight sm:text-2xl">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-white/85 sm:text-sm">
                        {post.subtitle}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
