import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, Play } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const INSTAGRAM_POSTS = [
  {
    id: "reel-1",
    type: "reel",
    label: "Brand Reel · 01",
    title: "Short-Form Storytelling",
    subtitle: "High-retention brand film & reel production",
    image: "/images/reel-content.jpg",
    tall: true,
  },
  {
    id: "post-2",
    type: "carousel",
    label: "Growth Strategy · 02",
    title: "Search & Brand Authority",
    subtitle: "Data-backed digital campaigns that convert",
    image: "/images/reel-strategy.jpg",
    tall: false,
  },
  {
    id: "reel-3",
    type: "reel",
    label: "Performance · 03",
    title: "Web & Paid Media Studio",
    subtitle: "Next.js flagships & high-ROAS funnels",
    image: "/images/reel-performance.jpg",
    tall: false,
  },
  {
    id: "post-4",
    type: "carousel",
    label: "Creator Program · 04",
    title: "Creator & Talent Launchpad",
    subtitle: "Identity, reels, and audience velocity",
    image: null,
    tall: true,
  },
] as const;

export function InstagramStorySection() {
  return (
    <section className="relative border-t border-[#111315]/[0.06] bg-[#F4FAF6] py-20 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Exact Narrativex Stay Connected / Follow Our Story */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#EAF7EF] px-4 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1D6F42]">
                  Stay Connected
                </span>
              </div>

              <h2 className="font-[family-name:var(--font-serif)] text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-[#111315] sm:text-5xl">
                Follow Our <span className="text-[#1D6F42]">Story</span>
              </h2>

              <p className="mt-5 max-w-[440px] text-base leading-relaxed text-[#64748B]">
                Behind the work, the wins, and the words — it all lives on our
                Instagram. Join the community building the future of creative
                media and digital growth.
              </p>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[#1D6F42] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(29,111,66,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#155733]"
                >
                  <span>Follow @innovatexdigital</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Staggered 2-Column Reels / Posts Masonry Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {INSTAGRAM_POSTS.map((post, idx) => (
                <Reveal key={post.id} delay={0.06 * idx}>
                  <div
                    className={`group relative overflow-hidden rounded-2xl border border-[#111315]/[0.08] bg-gradient-to-br from-[#1D6F42] to-[#2DB563] text-white shadow-md transition-transform duration-300 hover:-translate-y-1 ${
                      post.tall ? "aspect-[4/5]" : "aspect-[4/4]"
                    } ${idx % 2 === 1 ? "sm:translate-y-4" : ""}`}
                  >
                    {post.image && (
                      <>
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 50vw, 35vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/15" />
                      </>
                    )}

                    <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-black/35 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                          {post.label}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#111315] shadow-sm">
                          {post.type === "reel" ? (
                            <Play className="ml-0.5 h-4 w-4 fill-[#111315]" />
                          ) : (
                            <Layers className="h-4 w-4" />
                          )}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-[family-name:var(--font-serif)] text-lg font-bold leading-tight sm:text-2xl">
                          {post.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-white/90 sm:text-sm">
                          {post.subtitle}
                        </p>
                      </div>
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
