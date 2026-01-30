"use client";

import React, { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight,
  Twitch,
  Youtube,
  Instagram,
  Link as LinkIcon,
  MessageCircle,
  ShieldCheck,
  Calendar,
  Video,
} from "lucide-react";

// COG Media Group — Single-file, production-ready landing page
// Replace placeholder links/handles below.

const LINKS = {
  beacons: "https://beacons.ai/cogboys",
  twitch: "https://www.twitch.tv/cog_juan",
  tiktok: "#",
  instagram: "#",
  youtube: "#",
  discord: "#",
  snapchat: "https://www.snapchat.com/add/",
  emailTo: "mailto:hello@cogmediagroup.com",
};

const SLOGAN = "COG — Chosen by God, Driven to Greatness.";

export default function COGWebsite() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const schedule = useMemo(
    () => [
      { day: "Wednesday", time: "9:00 PM", tz: "EST", focus: "Mixed Content" },
      { day: "Friday", time: "8:00 PM", tz: "EST", focus: "Gaming Night" },
      { day: "Sunday", time: "7:00 PM", tz: "EST", focus: "Sports Talk" },
    ],
    []
  );

type FormKey = "name" | "email" | "message";

const onChange =
  (key: FormKey) =>
  (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((s) => ({ ...s, [key]: e.target.value }));


  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-[-140px] h-[320px] blur-3xl opacity-30" aria-hidden>
        <div className="mx-auto h-full w-[900px] rounded-full bg-emerald-400" />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-emerald-500/15 ring-1 ring-emerald-400/30 grid place-items-center">
              <span className="font-black tracking-tight">COG</span>
            </div>
            <div className="leading-tight">
              <div className="font-semibold">COG Media Group</div>
              <div className="text-xs text-white/60">Boston • Sports • Gaming</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-white/70">
            <a className="hover:text-white" href="#about">About</a>
            <a className="hover:text-white" href="#schedule">Schedule</a>
            <a className="hover:text-white" href="#content">Content</a>
            <a className="hover:text-white" href="#community">Community</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10">
              <a href={LINKS.beacons} target="_blank" rel="noreferrer">
                <LinkIcon className="mr-2 h-4 w-4" /> Link Hub
              </a>
            </Button>
            <Button asChild className="bg-emerald-500 text-black hover:bg-emerald-400">
              <a href={LINKS.twitch} target="_blank" rel="noreferrer">
                <Twitch className="mr-2 h-4 w-4" /> Watch Live
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.35),transparent_45%),radial-gradient(circle_at_70%_10%,rgba(255,255,255,0.12),transparent_40%),radial-gradient(circle_at_50%_80%,rgba(16,185,129,0.18),transparent_45%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,1))]" />
        </div>

        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20 relative">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <Badge className="bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/30">
                Built in Boston
              </Badge>
              <h1 className="mt-4 text-4xl md:text-5xl font-black tracking-tight">
                COG Media Group
              </h1>
              <p className="mt-3 text-lg text-white/75 max-w-prose">
                Sports. Gaming. Culture. A modern Boston-based collective building a community that competes with discipline and moves with purpose.
              </p>
              <p className="mt-4 text-white/90 font-semibold">{SLOGAN}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="bg-emerald-500 text-black hover:bg-emerald-400">
                  <a href="#community">
                    Join the Community <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10">
                  <a href="#content">
                    See Content <Video className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/70">
                <a className="inline-flex items-center gap-2 hover:text-white" href={LINKS.twitch} target="_blank" rel="noreferrer">
                  <Twitch className="h-4 w-4" /> Twitch
                </a>
                <a className="inline-flex items-center gap-2 hover:text-white" href={LINKS.youtube} target="_blank" rel="noreferrer">
                  <Youtube className="h-4 w-4" /> YouTube
                </a>
                <a className="inline-flex items-center gap-2 hover:text-white" href={LINKS.instagram} target="_blank" rel="noreferrer">
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
                <a className="inline-flex items-center gap-2 hover:text-white" href={LINKS.beacons} target="_blank" rel="noreferrer">
                  <LinkIcon className="h-4 w-4" /> Beacons
                </a>
              </div>
            </div>

            <Card className="bg-white/5 border-white/10 rounded-2xl overflow-hidden">
              <CardContent className="p-0">
                {/* Replace this with your banner image */}
                <div className="h-56 md:h-72 bg-[linear-gradient(135deg,rgba(16,185,129,0.35),rgba(255,255,255,0.05),rgba(0,0,0,0.6))] relative">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(16,185,129,0.30),transparent_50%)]" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm text-white/70">Next Stream</div>
                        <div className="text-xl font-bold">Friday • 8:00 PM EST</div>
                      </div>
                      <Button asChild size="sm" className="bg-emerald-500 text-black hover:bg-emerald-400">
                        <a href="#schedule">View Schedule</a>
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="grid gap-3 md:grid-cols-3">
                    <MiniStat label="Focus" value="Sports + Gaming" />
                    <MiniStat label="Home" value="Boston" />
                    <MiniStat label="Community" value="Discord" />
                  </div>
                  <Separator className="my-4 bg-white/10" />
                  <div className="text-sm text-white/70">
                    Want everything in one place? Use the link hub.
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10">
                      <a href={LINKS.beacons} target="_blank" rel="noreferrer">Open Beacons</a>
                    </Button>
                    <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10">
                      <a href={LINKS.emailTo}>Business Inquiries</a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="bg-white/5 border-white/10 rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-emerald-300" />
                <h2 className="text-lg font-bold">Who we are</h2>
              </div>
              <p className="mt-3 text-white/70">
                COG Media Group is a Boston-based collective focused on competitive energy, clean production, and community-first culture.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-emerald-300" />
                <h2 className="text-lg font-bold">What we do</h2>
              </div>
              <p className="mt-3 text-white/70">
                Live streams, short-form clips, and weekly long-form YouTube content (higher production starting May).
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-emerald-300" />
                <h2 className="text-lg font-bold">The vibe</h2>
              </div>
              <p className="mt-3 text-white/70">
                Modern, clean, professional — Boston pride, sports debate, competitive gaming, and respect always.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Schedule */}
      <section id="schedule" className="mx-auto max-w-6xl px-4 pb-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black">Stream schedule</h2>
            <p className="text-white/70 mt-1">Consistent times build a real community.</p>
          </div>
          <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10">
            <a href={LINKS.twitch} target="_blank" rel="noreferrer">Open Twitch</a>
          </Button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {schedule.map((s) => (
            <Card key={s.day} className="bg-white/5 border-white/10 rounded-2xl">
              <CardContent className="p-6">
                <div className="text-sm text-white/60">{s.focus}</div>
                <div className="mt-1 text-xl font-bold">{s.day}</div>
                <div className="mt-2 text-white/80">{s.time} {s.tz}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Content */}
      <section id="content" className="mx-auto max-w-6xl px-4 py-14 border-t border-white/10">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="text-2xl font-black">Content lanes</h2>
            <p className="mt-2 text-white/70">
              We build moments on stream, then turn them into clips and weekly long-form episodes.
            </p>
            <div className="mt-5 grid gap-3">
              <Lane title="Live" desc="Twitch-first streams with clean overlays and strong chat engagement." />
              <Lane title="Clips" desc="Short-form edits for TikTok/Shorts/Reels: reactions, highlights, debates." />
              <Lane title="YouTube" desc="Weekly long-form (higher production starting May): group challenges, IRL Boston, sports talk." />
            </div>
          </div>

          <Card className="bg-white/5 border-white/10 rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-bold">Featured</h3>
              <p className="mt-2 text-sm text-white/70">
                Replace these placeholders with embeds once you have your first uploads.
              </p>
              <div className="mt-4 grid gap-3">
                <EmbedPlaceholder label="Latest YouTube Video" />
                <EmbedPlaceholder label="Top Twitch Clip" />
                <EmbedPlaceholder label="Newest TikTok" />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button asChild className="bg-emerald-500 text-black hover:bg-emerald-400">
                  <a href={LINKS.beacons} target="_blank" rel="noreferrer">All Links</a>
                </Button>
                <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10">
                  <a href={LINKS.youtube} target="_blank" rel="noreferrer">YouTube</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Community */}
      <section id="community" className="mx-auto max-w-6xl px-4 pb-14">
        <Card className="bg-white/5 border-white/10 rounded-2xl overflow-hidden">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-2xl font-black">Join the community</h2>
                <p className="mt-2 text-white/70 max-w-prose">
                  The Discord is the HQ: announcements, roles, watch parties, and stream nights.
                </p>
                <p className="mt-3 font-semibold text-white/90">{SLOGAN}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="bg-emerald-500 text-black hover:bg-emerald-400">
                  <a href={LINKS.discord} target="_blank" rel="noreferrer">Join Discord</a>
                </Button>
                <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10">
                  <a href={LINKS.beacons} target="_blank" rel="noreferrer">Open Link Hub</a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-14 border-t border-white/10">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-black">Business inquiries</h2>
            <p className="mt-2 text-white/70">
              Brand deals, collaborations, events, or production work — reach out.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button asChild className="bg-emerald-500 text-black hover:bg-emerald-400">
                <a href={LINKS.emailTo}>Email us</a>
              </Button>
              <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10">
                <a href={LINKS.beacons} target="_blank" rel="noreferrer">Socials</a>
              </Button>
            </div>
            <p className="mt-4 text-xs text-white/50">
              Tip: use a shared brand email (e.g., hello@cogmediagroup.com) and enable 2FA on everything.
            </p>
          </div>

          <Card className="bg-white/5 border-white/10 rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-bold">Quick message</h3>
              <p className="mt-2 text-sm text-white/70">
                This form is a template. To make it actually send, connect it to a form backend (e.g., Formspree) or your own API.
              </p>
              <div className="mt-4 grid gap-3">
                <Input
                  value={form.name}
                  onChange={onChange("name")}
                  placeholder="Name"
                  className="bg-black/40 border-white/10"
                />
                <Input
                  value={form.email}
                  onChange={onChange("email")}
                  placeholder="Email"
                  className="bg-black/40 border-white/10"
                />
                <Textarea
                  value={form.message}
                  onChange={onChange("message")}
                  placeholder="Message"
                  className="min-h-[120px] bg-black/40 border-white/10"
                />
                <Button
                  type="button"
                  className="bg-emerald-500 text-black hover:bg-emerald-400"
                  onClick={() => alert("Hook this up to a form backend (Formspree) to send messages.")}
                >
                  Send
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-white/60 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} COG Media Group. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-4">
            <a className="hover:text-white" href={LINKS.twitch} target="_blank" rel="noreferrer">Twitch</a>
            <a className="hover:text-white" href={LINKS.youtube} target="_blank" rel="noreferrer">YouTube</a>
            <a className="hover:text-white" href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a className="hover:text-white" href={LINKS.beacons} target="_blank" rel="noreferrer">Beacons</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/30 p-3">
      <div className="text-xs text-white/60">{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </div>
  );
}

function Lane({ title, desc }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="font-bold">{title}</div>
      <div className="mt-1 text-sm text-white/70">{desc}</div>
    </div>
  );
}

function EmbedPlaceholder({ label }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/30 p-4">
      <div className="text-sm font-semibold">{label}</div>
      <div className="mt-2 text-xs text-white/60">
        Replace with an embed (YouTube iframe, TikTok embed, or Twitch clip).
      </div>
      <div className="mt-4 h-24 rounded-lg border border-dashed border-white/15 bg-black/20" />
    </div>
  );
}
