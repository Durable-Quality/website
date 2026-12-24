import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { LogoMark } from "@/components/site/logo"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { SubstackIcon } from "@/components/site/substack-icon"

export default function Page() {
  return (
    <div className="min-h-svh">
      <SiteHeader />
      <main className="mx-auto max-w-6xl border-x">
        <Hero />
        <Ticker />
        <Products />
        <DurableTesting />
        <Substack />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="relative grid items-center gap-10 px-6 pt-20 pb-16 md:px-10 md:pt-28 md:pb-24 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="flex max-w-2xl flex-col items-start gap-8">
          <h1 className="font-heading text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-balance md:text-6xl">
            Quality assured software.
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Most software is built, then checked. We build through a different
            lens where quality is the starting principle, not a gate at the end.
          </p>
        </div>
        {/* Centered above the headline on small screens, beside it from `lg`
            up. */}
        <div className="order-first mx-auto w-fit p-8 lg:order-none lg:mx-0 lg:p-12">
          <LogoMark
            className="size-40 md:size-56 lg:size-72 xl:size-80"
            sizes="(min-width: 1024px) 448px, 314px"
            loading="eager"
          />
        </div>
      </div>
    </section>
  )
}

// Logos are the same opaque square PNGs the product cards use, with the
// same `zoom` crops to even out the padding baked into the source art.
const products = [
  { name: "Burn", logo: { src: "/burn.png", zoom: "" } },
  { name: "OmniLens", logo: { src: "/omnilens.png", zoom: "scale-140" } },
  { name: "SpecProof", logo: { src: "/SpecProof.png", zoom: "scale-165" } },
  { name: "Port", logo: { src: "/port.png", zoom: "" } },
  { name: "Trio", logo: { src: "/trio-orange.svg", zoom: "" } },
  { name: "Skill Catalog", logo: { src: "/skill-catalog.png", zoom: "" } },
]

// Firefox draws the logos on whole pixels only, so any speed that isn't a whole
// pixel per frame looks jerky. 60px a second is exactly one per frame at 60Hz;
// the loop's length is set, not measured, so it stays exact as products change.
const tickerLoop = products.length * 2 * 140
const tickerSeconds = tickerLoop / 60

function Ticker() {
  return (
    <section className="overflow-hidden border-b py-4" aria-hidden="true">
      <div
        className="flex w-max animate-ticker"
        style={{ animationDuration: `${tickerSeconds}s` }}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center justify-around"
            style={{ width: tickerLoop }}
          >
            {[0, 1].map((repeat) =>
              products.map((product) => (
                <li
                  key={`${repeat}-${product.name}`}
                  // Tight gap inside the pair; `justify-around` on the list
                  // is what separates one product from the next.
                  className="flex items-center gap-3 text-muted-foreground"
                >
                  <span className="size-5 overflow-hidden rounded-sm border">
                    {/* Above the fold: eager so the tiles are painted with the
                        first frame instead of popping in after it. */}
                    <Image
                      src={product.logo.src}
                      alt=""
                      width={40}
                      height={40}
                      priority
                      className={cn(
                        "size-full object-cover",
                        product.logo.zoom
                      )}
                    />
                  </span>
                  <span className="text-base">{product.name}</span>
                </li>
              ))
            )}
          </ul>
        ))}
      </div>
    </section>
  )
}

// Each product's logo is an opaque square PNG that carries its own
// background, so it fills the tile rather than sitting on a tinted box.
// `zoom` crops the dead padding baked into the source art, so all the
// marks read at roughly the same visual weight.
const productCards = [
  {
    logo: { src: "/burn.png", zoom: "" },
    title: "Burn",
    href: "https://burnusage.xyz/",
    // A macOS download rather than something you can open in the browser, so
    // it takes a "Notify Me" badge where the live products say "Try Now".
    badge: "Notify Me",
    // Burn's brand accent: burnt clay #d97757
    accent: {
      box: "border-[#d97757]/40",
      card: "group-hover:ring-[#d97757]/60",
      arrow: "text-[#d97757]",
      badge: "border-[#d97757]/40 text-[#d97757]",
    },
    description:
      "Your Claude usage, always visible. A macOS menu bar app that tracks sessions and weekly limits in real time, so a rate limit never catches you off guard.",
  },
  {
    logo: { src: "/omnilens.png", zoom: "scale-140" },
    title: "OmniLens",
    href: "https://www.omnilens.xyz/",
    badge: "Try Now",
    // Neutral tile border; accent is blue #4d9fff
    accent: {
      box: "border-border",
      card: "group-hover:ring-[#4d9fff]/60",
      arrow: "text-[#4d9fff]",
      badge: "border-[#4d9fff]/40 text-[#4d9fff]",
    },
    description:
      "Workflow health, finally visible. An open-source dashboard for GitHub Actions: success rates, runtimes, and stability trends across every repository.",
  },
  {
    logo: { src: "/SpecProof.png", zoom: "scale-165" },
    title: "SpecProof",
    href: "https://specproofoss.vercel.app/",
    badge: "Try Now",
    // Neutral tile border; accent is SpecProof's verified-green #00e5a0
    accent: {
      box: "border-border",
      card: "group-hover:ring-[#00e5a0]/60",
      arrow: "text-[#00e5a0]",
      badge: "border-[#00e5a0]/40 text-[#00e5a0]",
    },
    description:
      "Proof that your tests cover your spec. Audits every OpenAPI operation against real test assertions, and fails the build when coverage drifts.",
  },
  {
    logo: { src: "/port.png", zoom: "" },
    title: "Port",
    href: "https://github.com/Hiccup-za/port-releases",
    badge: "Download",
    // Port's brand accent: the light blue at the top of its icon #48cae4
    accent: {
      box: "border-[#48cae4]/40",
      card: "group-hover:ring-[#48cae4]/60",
      arrow: "text-[#48cae4]",
      badge: "border-[#48cae4]/40 text-[#48cae4]",
    },
    description:
      "Every port open on your Mac, and what it's from. A free menu bar app that names the project, database, container or app behind each one.",
  },
  // Trio and Skill Catalog have no public page yet, so they have no `href` and
  // render as plain cards. Add one, and change the badge, when they go live.
  {
    logo: { src: "/trio-orange.svg", zoom: "" },
    title: "Trio",
    badge: "Coming Soon",
    // Trio's brand accent: the orange of its logo #ff7033
    accent: {
      box: "border-[#ff7033]/40",
      card: "group-hover:ring-[#ff7033]/60",
      arrow: "text-[#ff7033]",
      badge: "border-[#ff7033]/40 text-[#ff7033]",
    },
    description:
      "Your local app on desktop, mobile and tablet, side by side. Scroll or click a link in one view and the others follow.",
  },
  {
    logo: { src: "/skill-catalog.png", zoom: "" },
    title: "Skill Catalog",
    badge: "Coming Soon",
    // Skill Catalog's brand accent: blue #3b82f6
    accent: {
      box: "border-[#3b82f6]/40",
      card: "group-hover:ring-[#3b82f6]/60",
      arrow: "text-[#3b82f6]",
      badge: "border-[#3b82f6]/40 text-[#3b82f6]",
    },
    description:
      "Every skill you have, checked. A local web app that shows each Claude Code skill on your machine, what's wrong with it, and what changed.",
  },
]

function Products() {
  return (
    <section
      id="products"
      className="scroll-mt-16 border-b px-6 py-20 md:px-10"
    >
      <div className="mb-12 flex flex-col gap-4">
        <h2 className="font-heading text-3xl font-bold tracking-[-0.02em] md:text-4xl">
          Durable Tools
        </h2>
        <p className="text-base leading-relaxed text-pretty text-muted-foreground">
          Software for developers, held to the standard in our name.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {productCards.map((product) => {
          const card = (
            <Card
              className={cn(
                "h-full transition-shadow duration-200",
                product.accent?.card ?? "group-hover:ring-foreground/25"
              )}
            >
              <CardHeader>
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className={cn(
                      "size-12 overflow-hidden rounded-md border",
                      product.accent ? product.accent.box : "border-border"
                    )}
                  >
                    <Image
                      src={product.logo.src}
                      alt=""
                      width={96}
                      height={96}
                      className={cn(
                        "size-full object-cover",
                        product.logo.zoom
                      )}
                    />
                  </div>
                  {product.badge && (
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-1 font-mono text-[10px] leading-none font-medium tracking-[0.15em] uppercase",
                        product.accent?.badge ??
                          "border-border text-muted-foreground"
                      )}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  {product.title}
                  {product.href && (
                    <>
                      {/* The arrow is the sighted cue that the card opens a new
                          tab; this is the same information for screen readers,
                          folded into the link's accessible name. */}
                      <span className="sr-only">(opens in a new tab)</span>
                      <ArrowUpRight
                        className={cn(
                          "size-3.5",
                          product.accent?.arrow ?? "text-foreground"
                        )}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </CardTitle>
                <CardDescription className="leading-relaxed">
                  {product.description}
                </CardDescription>
              </CardHeader>
            </Card>
          )
          return product.href ? (
            <a
              key={product.title}
              href={product.href}
              target="_blank"
              rel="noreferrer"
              data-track="product_click"
              data-product={product.title.toLowerCase()}
              data-badge={product.badge}
              className="group block h-full"
            >
              {card}
            </a>
          ) : (
            // No `group`: the hover ring is the cue that a card is a link.
            <div key={product.title} className="h-full">
              {card}
            </div>
          )
        })}
      </div>
    </section>
  )
}

// Plain anchors, not next/link: /durable-testing is the static Durable Testing guide in
// public/durable-testing, not a route of this app. The images are the guide's overview
// drawings, pre-rendered as static SVGs in its dark palette so this page needs
// no script to draw them.
const durableTestingPages = [
  {
    image: "/testing-overview/testing-principles.svg",
    title: "The 7 testing principles",
    href: "/durable-testing/testing-principles",
    description:
      "Seven constraints every test strategy lives inside, from risk-based testing to the absence-of-errors fallacy.",
  },
  {
    image: "/testing-overview/sdlc-stlc.svg",
    title: "SDLC & STLC",
    href: "/durable-testing/sdlc-stlc",
    description:
      "How software gets built, how it gets tested, and where the two meet in the V-model.",
  },
  {
    image: "/testing-overview/test-pyramid.svg",
    title: "The testing triangle",
    href: "/durable-testing/test-pyramid",
    description:
      "How many unit, integration and E2E tests to write, and why the shape matters.",
  },
]

function DurableTesting() {
  return (
    <section id="testing" className="scroll-mt-16 border-b px-6 py-20 md:px-10">
      <div className="mb-12 flex flex-col items-start gap-4">
        <h2 className="font-heading text-3xl font-bold tracking-[-0.02em] md:text-4xl">
          Durable Testing
        </h2>
        <p className="text-base leading-relaxed text-pretty text-muted-foreground">
          The core ideas behind software testing, written for developers and the
          AI agents that work alongside them.
        </p>
      </div>
      <div className="mb-6 grid gap-6 md:grid-cols-3">
        {durableTestingPages.map((page) => (
          <a
            key={page.href}
            href={page.href}
            data-track="durable_testing_click"
            data-location="card"
            data-page={page.href.split("/").pop()}
            className="group block h-full"
          >
            <Card className="h-full pt-0 transition-shadow duration-200 group-hover:ring-foreground/25">
              <div className="border-b bg-muted/40 bg-[radial-gradient(var(--color-border)_1px,transparent_1.3px)] bg-size-[18px_18px] px-2.5 py-2">
                <Image
                  src={page.image}
                  alt=""
                  width={240}
                  height={140}
                  unoptimized
                  className="h-auto w-full"
                />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  {page.title}
                  <ArrowUpRight
                    className="size-3.5 text-foreground"
                    aria-hidden="true"
                  />
                </CardTitle>
                <CardDescription className="leading-relaxed">
                  {page.description}
                </CardDescription>
              </CardHeader>
            </Card>
          </a>
        ))}
      </div>
      <div className="flex justify-center">
        <Button
          size="lg"
          nativeButton={false}
          render={<a href="/durable-testing" />}
          data-track="durable_testing_click"
          data-location="section_button"
        >
          Read Durable Testing
          <ArrowUpRight data-icon="inline-end" />
        </Button>
      </div>
    </section>
  )
}

const substackPosts = [
  {
    title: "Agentic or not, here it comes",
    excerpt:
      "My first encounter with AI was back in 2023 when Cursor launched and we were each given a license and told to use it and see if it's helpful in any way.",
    date: "Sep 8",
    href: "https://durableqa.substack.com/p/agentic-or-not-here-it-comes",
    image:
      "https://substackcdn.com/image/fetch/$s_!-oll!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Facd73480-5618-46f4-bb19-9f4936259abf_2051x767.png",
  },
]

function Substack() {
  return (
    <section
      id="substack"
      className="scroll-mt-16 border-b px-6 py-20 md:px-10"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <h2 className="font-heading text-3xl font-bold tracking-[-0.02em] md:text-4xl">
          Substack
        </h2>
        <p className="text-base leading-relaxed text-pretty text-muted-foreground">
          Articles on engineering Durable Quality in today&apos;s agentic
          landscape.
        </p>
        <div
          className={cn(
            "grid w-full gap-6 text-left",
            substackPosts.length > 1 ? "sm:grid-cols-2" : "max-w-sm"
          )}
        >
          {substackPosts.map((post) => {
            const card = (
              <Card className="relative isolate h-full min-h-56 transition-[transform,box-shadow] duration-200 group-hover:scale-[1.03] group-hover:ring-foreground/25 motion-reduce:scale-100 motion-reduce:transition-none">
                {post.image && (
                  <div className="absolute inset-0 -z-10 overflow-hidden">
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      priority
                      sizes="(min-width: 640px) 24rem, 100vw"
                      className="scale-110 object-cover blur-sm transition-[filter] duration-300 group-hover:blur-[2px] motion-reduce:transition-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/20" />
                  </div>
                )}
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between">
                    <span
                      className={cn(
                        "rounded-full border border-border px-2.5 py-1 font-mono text-[10px] leading-none font-medium tracking-[0.15em] text-muted-foreground uppercase",
                        post.image &&
                          "transition-[text-shadow] duration-300 text-shadow-sm group-hover:text-shadow-[0_1px_2px_rgba(0,0,0,0.9),0_2px_8px_rgba(0,0,0,0.7)]"
                      )}
                    >
                      {post.date ?? "Coming Soon"}
                    </span>
                    {post.href && (
                      <>
                        <span className="sr-only">(opens in a new tab)</span>
                        <ArrowUpRight
                          className="size-3.5 text-foreground"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </div>
                  <CardTitle
                    className={cn(
                      "font-mono text-sm font-medium tracking-[0.15em]",
                      post.image &&
                        "transition-[text-shadow] duration-300 text-shadow-sm group-hover:text-shadow-[0_1px_2px_rgba(0,0,0,0.9),0_2px_8px_rgba(0,0,0,0.7)]"
                    )}
                  >
                    {post.title}
                  </CardTitle>
                  <CardDescription
                    className={cn(
                      "leading-relaxed",
                      post.image &&
                        "transition-[text-shadow] duration-300 text-shadow-sm group-hover:text-shadow-[0_1px_2px_rgba(0,0,0,0.9),0_2px_8px_rgba(0,0,0,0.7)]"
                    )}
                  >
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
              </Card>
            )
            return post.href ? (
              <a
                key={post.title}
                href={post.href}
                target="_blank"
                rel="noreferrer"
                data-track="substack_click"
                data-location="post"
                className="group block h-full"
              >
                {card}
              </a>
            ) : (
              <div key={post.title} className="h-full opacity-70">
                {card}
              </div>
            )
          })}
        </div>
        <Button
          size="lg"
          nativeButton={false}
          render={
            <a
              href="https://durableqa.substack.com/"
              target="_blank"
              rel="noreferrer"
            />
          }
          data-track="substack_click"
          data-location="section_button"
        >
          <SubstackIcon data-icon="inline-start" className="text-[#FF6719]" />
          Read on Substack
          <span className="sr-only">(opens in a new tab)</span>
          <ArrowUpRight data-icon="inline-end" />
        </Button>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 px-6 py-24 md:px-10 md:py-32">
      {/* No `max-w-2xl` here: it wrapped the headline at every width. The logo
          and buttons are centered regardless. */}
      <div className="mx-auto flex flex-col items-center gap-8 text-center">
        <LogoMark className="size-20 md:size-24" sizes="135px" />
        {/* The heading's width is a fixed multiple of its font size, so
            scaling with `vw` keeps it on one line at a steady share of the section's
            inner width, and the `clamp` ceiling stops it growing once `main`
            hits `max-w-6xl`. It still wraps to two balanced lines on phones,
            where a single line would be unreadably small. */}
        <h2 className="font-heading text-[clamp(1.875rem,5vw,3.75rem)] font-bold tracking-[-0.02em] text-balance">
          Built with confidence.
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={
              <a
                href="https://x.com/DurableQA"
                target="_blank"
                rel="noreferrer"
              />
            }
            data-track="x_follow_click"
            data-location="contact"
          >
            Follow us on X<span className="sr-only">(opens in a new tab)</span>
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
