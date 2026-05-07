"use client";

import { Check, Copy, Download, Link2, Palette, QrCode, ShieldCheck, Sparkles, Type } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type QRExtension = "png" | "svg";

type QRCodeStylingInstance = {
  append: (container: HTMLElement) => void;
  update: (options: Record<string, unknown>) => void;
  download: (options: { name: string; extension: QRExtension }) => void;
};

const defaultText = "https://example.com/launch";

const highlights: Array<{ Icon: LucideIcon; title: string; body: string }> = [
  { Icon: ShieldCheck, title: "No expiration", body: "Static codes that keep working." },
  { Icon: Palette, title: "Brand colors", body: "Match campaigns and products." },
  { Icon: Download, title: "PNG + SVG", body: "Ready for Vercel, Hostinger, or any host." }
];

const presets = [
  { name: "Obsidian", dot: "#0f172a", background: "#ffffff" },
  { name: "Stripe", dot: "#635bff", background: "#f8fafc" },
  { name: "Linear", dot: "#5e6ad2", background: "#ffffff" },
  { name: "Emerald", dot: "#047857", background: "#ecfdf5" }
];

function safeFilename(value: string) {
  const normalized = value.replace(/^https?:\/\//, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
  return normalized ? `prismqr-${normalized.slice(0, 42)}` : "prismqr-code";
}

export default function QRGenerator() {
  const [value, setValue] = useState(defaultText);
  const [dotColor, setDotColor] = useState("#0f172a");
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState<QRExtension | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const qrRef = useRef<QRCodeStylingInstance | null>(null);

  const qrOptions = useMemo(
    () => ({
      width: 320,
      height: 320,
      type: "svg",
      data: value.trim() || " ",
      margin: 18,
      qrOptions: {
        errorCorrectionLevel: "H"
      },
      imageOptions: {
        crossOrigin: "anonymous",
        margin: 8
      },
      dotsOptions: {
        color: dotColor,
        type: "rounded"
      },
      backgroundOptions: {
        color: backgroundColor
      },
      cornersSquareOptions: {
        color: dotColor,
        type: "extra-rounded"
      },
      cornersDotOptions: {
        color: dotColor,
        type: "dot"
      }
    }),
    [backgroundColor, dotColor, value]
  );

  useEffect(() => {
    let isMounted = true;

    async function renderQR() {
      const QRModule = await import("qr-code-styling");
      const QRCodeStyling = QRModule.default as new (options: Record<string, unknown>) => QRCodeStylingInstance;

      if (!isMounted || !containerRef.current) {
        return;
      }

      if (!qrRef.current) {
        qrRef.current = new QRCodeStyling(qrOptions);
        containerRef.current.innerHTML = "";
        qrRef.current.append(containerRef.current);
        return;
      }

      qrRef.current.update(qrOptions);
    }

    renderQR();

    return () => {
      isMounted = false;
    };
  }, [qrOptions]);

  const handleCopy = useCallback(async () => {
    if (!value.trim()) return;

    await navigator.clipboard.writeText(value.trim());
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }, [value]);

  const handleDownload = useCallback(
    (extension: QRExtension) => {
      if (!qrRef.current) return;

      qrRef.current.download({ name: safeFilename(value), extension });
      setDownloaded(extension);
      window.setTimeout(() => setDownloaded(null), 1600);
    },
    [value]
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(99,91,255,0.14),_transparent_34%),linear-gradient(135deg,#ffffff_0%,#f6f8fb_48%,#eef2ff_100%)] text-slate-950">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-6 sm:px-8 lg:min-h-screen lg:px-10 lg:py-8">
        <nav className="flex items-center justify-between rounded-full border border-white/70 bg-white/70 px-4 py-3 shadow-sm shadow-slate-200/70 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-950/15">
              <QrCode className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">PrismQR</p>
              <p className="text-xs text-slate-500">Static • private • no expiry</p>
            </div>
          </div>
          <a className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:inline-flex" href="#generator">
            Start creating
          </a>
        </nav>

        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1.03fr_0.97fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-2 text-sm font-medium text-indigo-700 shadow-sm shadow-indigo-100/60 backdrop-blur">
              <Sparkles className="size-4" />
              Premium QR generation for every launch
            </div>

            <div className="space-y-6">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl">
                Design static QR codes that feel unmistakably modern.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                Generate fast, permanent QR codes from any URL or text. Customize the palette, preview instantly, copy the source, and export crisp PNG or SVG assets for print, product, and web.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {highlights.map(({ Icon, title, body }) => (
                <div key={title} className="rounded-3xl border border-white/80 bg-white/70 p-4 shadow-sm shadow-slate-200/80 backdrop-blur-xl">
                  <Icon className="mb-3 size-5 text-indigo-600" />
                  <h2 className="font-semibold tracking-tight">{title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-500">{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="generator" className="rounded-[2rem] border border-white/80 bg-white/80 p-3 shadow-2xl shadow-indigo-950/10 backdrop-blur-2xl sm:p-4">
            <div className="grid gap-4 rounded-[1.6rem] border border-slate-100 bg-slate-50/80 p-4 lg:grid-cols-[1fr_0.9fr]">
              <div className="space-y-5 rounded-[1.35rem] bg-white p-5 shadow-sm shadow-slate-200/80">
                <div>
                  <p className="text-sm font-semibold text-slate-950">Create your QR</p>
                  <p className="mt-1 text-sm text-slate-500">Paste any URL, campaign landing page, contact detail, or plain text.</p>
                </div>

                <label className="block space-y-2">
                  <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Link2 className="size-4" /> URL or text
                  </span>
                  <textarea
                    className="min-h-36 w-full resize-none rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base leading-7 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                    placeholder="https://yourdomain.com or any text"
                  />
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="space-y-2 rounded-3xl border border-slate-200 bg-slate-50 p-3">
                    <span className="flex items-center justify-between text-sm font-medium text-slate-700">
                      QR color
                      <input className="size-9 cursor-pointer rounded-xl border-0 bg-transparent" type="color" value={dotColor} onChange={(event) => setDotColor(event.target.value)} aria-label="QR color" />
                    </span>
                    <input className="w-full bg-transparent text-sm font-semibold text-slate-950 outline-none" value={dotColor} onChange={(event) => setDotColor(event.target.value)} />
                  </label>
                  <label className="space-y-2 rounded-3xl border border-slate-200 bg-slate-50 p-3">
                    <span className="flex items-center justify-between text-sm font-medium text-slate-700">
                      Background
                      <input className="size-9 cursor-pointer rounded-xl border-0 bg-transparent" type="color" value={backgroundColor} onChange={(event) => setBackgroundColor(event.target.value)} aria-label="Background color" />
                    </span>
                    <input className="w-full bg-transparent text-sm font-semibold text-slate-950 outline-none" value={backgroundColor} onChange={(event) => setBackgroundColor(event.target.value)} />
                  </label>
                </div>

                <div className="flex flex-wrap gap-2">
                  {presets.map((preset) => (
                    <button
                      key={preset.name}
                      className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950"
                      type="button"
                      onClick={() => {
                        setDotColor(preset.dot);
                        setBackgroundColor(preset.background);
                      }}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/15 transition hover:-translate-y-0.5 hover:shadow-xl" type="button" onClick={() => handleDownload("png")}>
                    <Download className="size-4" /> {downloaded === "png" ? "Saved" : "PNG"}
                  </button>
                  <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md" type="button" onClick={() => handleDownload("svg")}>
                    <Download className="size-4" /> {downloaded === "svg" ? "Saved" : "SVG"}
                  </button>
                  <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700 transition hover:-translate-y-0.5 hover:bg-indigo-100" type="button" onClick={handleCopy}>
                    {copied ? <Check className="size-4" /> : <Copy className="size-4" />} {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <aside className="flex flex-col justify-between gap-5 rounded-[1.35rem] bg-slate-950 p-5 text-white shadow-xl shadow-slate-950/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">Live preview</p>
                    <p className="text-xs text-slate-400">Updates as you type</p>
                  </div>
                  <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">Active</div>
                </div>

                <div className="relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center rounded-[2rem] bg-[linear-gradient(145deg,rgba(255,255,255,0.16),rgba(255,255,255,0.04))] p-4 ring-1 ring-white/10">
                  <div className="absolute inset-6 rounded-[1.5rem] bg-white/5 blur-xl" />
                  <div className="relative rounded-[1.5rem] bg-white p-3 shadow-2xl shadow-black/30">
                    <div ref={containerRef} className="qr-preview flex size-[min(64vw,320px)] max-h-80 max-w-80 items-center justify-center overflow-hidden rounded-[1.2rem]" aria-label="Generated QR code preview" />
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-200">
                    <Type className="size-4" /> Encoded content
                  </div>
                  <p className="line-clamp-3 break-words text-sm leading-6 text-slate-400">{value.trim() || "Add a URL or text to generate a QR code."}</p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
