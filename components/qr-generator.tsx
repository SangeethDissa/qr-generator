"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type CornerShape = "rounded" | "extra-rounded" | "square";

type QrStylingInstance = {
  append: (container: HTMLElement) => void;
  update: (options: Record<string, unknown>) => void;
  download: (options: { name: string; extension: "png" }) => void;
};

const presets = [
  {
    name: "Aurora",
    dots: "#111827",
    corner: "#7c3aed",
    background: "#ffffff",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    name: "Ocean",
    dots: "#0f766e",
    corner: "#0ea5e9",
    background: "#f0fdfa",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    name: "Ember",
    dots: "#7f1d1d",
    corner: "#f97316",
    background: "#fff7ed",
    accent: "from-orange-400 to-rose-500",
  },
];

const defaultValue = "https://example.com/launch?source=lumina-qr";

export function QrGenerator() {
  const [value, setValue] = useState(defaultValue);
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [cornerShape, setCornerShape] = useState<CornerShape>("extra-rounded");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const qrRef = useRef<QrStylingInstance | null>(null);

  const activePreset = presets[selectedPreset];
  const sanitizedValue = value.trim() || "Add text or a URL to generate your QR code";

  const qrOptions = useMemo(
    () => ({
      width: 300,
      height: 300,
      type: "canvas",
      data: sanitizedValue,
      margin: 12,
      qrOptions: {
        typeNumber: 0,
        mode: "Byte",
        errorCorrectionLevel: "H",
      },
      dotsOptions: {
        type: "rounded",
        color: activePreset.dots,
        gradient: {
          type: "linear",
          rotation: 0.8,
          colorStops: [
            { offset: 0, color: activePreset.corner },
            { offset: 1, color: activePreset.dots },
          ],
        },
      },
      backgroundOptions: {
        color: activePreset.background,
      },
      cornersSquareOptions: {
        type: cornerShape,
        color: activePreset.corner,
      },
      cornersDotOptions: {
        type: "dot",
        color: activePreset.corner,
      },
    }),
    [activePreset, cornerShape, sanitizedValue],
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    let isMounted = true;

    async function createQrCode() {
      const { default: QRCodeStyling } = await import("qr-code-styling");

      if (!isMounted || !previewRef.current || qrRef.current) {
        return;
      }

      qrRef.current = new QRCodeStyling(qrOptions) as QrStylingInstance;
      previewRef.current.innerHTML = "";
      qrRef.current.append(previewRef.current);
      setIsReady(true);
    }

    createQrCode();

    return () => {
      isMounted = false;
    };
  }, [qrOptions]);

  useEffect(() => {
    if (!qrRef.current) {
      return;
    }

    qrRef.current.update(qrOptions);
  }, [qrOptions]);

  function downloadQrCode() {
    qrRef.current?.download({ name: "lumina-qr-code", extension: "png" });
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 transition-colors duration-500 dark:bg-[#050816] dark:text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-10rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet-400/30 blur-3xl dark:bg-violet-500/20" />
        <div className="absolute bottom-[-12rem] right-[-8rem] h-[30rem] w-[30rem] rounded-full bg-cyan-300/30 blur-3xl dark:bg-cyan-500/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.8),transparent_25%),linear-gradient(rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:100%_100%,44px_44px,44px_44px] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.16),transparent_25%),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]" />
      </div>

      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 rounded-full border border-white/70 bg-white/70 px-4 py-3 shadow-lg shadow-slate-200/60 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-black/20">
          <div className="flex items-center gap-3">
            <div className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${activePreset.accent} text-lg font-black text-white shadow-lg`}>
              QR
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-600 dark:text-violet-300">Lumina</p>
              <h1 className="text-lg font-bold sm:text-xl">QR Generator</h1>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsDarkMode((current) => !current)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/10 dark:text-white"
            aria-pressed={isDarkMode}
          >
            {isDarkMode ? "Light mode" : "Dark mode"}
          </button>
        </header>

        <div className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1fr_0.95fr] lg:py-16">
          <div className="space-y-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
                Live preview enabled
              </div>
              <div className="max-w-3xl space-y-4">
                <h2 className="text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
                  Create premium QR codes in seconds.
                </h2>
                <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                  Paste any URL or text, tune the visual style, preview it instantly, and download a polished PNG ready for campaigns, packaging, events, and profiles.
                </p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-2xl shadow-slate-200/70 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/30 sm:p-6">
              <label htmlFor="qr-value" className="text-sm font-bold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                Text or URL
              </label>
              <textarea
                id="qr-value"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                className="mt-3 min-h-36 w-full resize-none rounded-3xl border border-slate-200 bg-white p-5 text-base leading-7 text-slate-900 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-400/20 dark:border-white/10 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-slate-500"
                placeholder="Enter a website, Wi-Fi details, coupon code, or any text..."
              />

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">Palette</p>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {presets.map((preset, index) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => setSelectedPreset(index)}
                        className={`rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 ${
                          selectedPreset === index
                            ? "border-violet-400 bg-violet-50 ring-4 ring-violet-400/20 dark:bg-violet-400/10"
                            : "border-slate-200 bg-white/60 dark:border-white/10 dark:bg-white/5"
                        }`}
                      >
                        <span className={`mb-3 block h-8 rounded-xl bg-gradient-to-br ${preset.accent}`} />
                        <span className="text-sm font-bold">{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">Corners</p>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {(["extra-rounded", "rounded", "square"] as CornerShape[]).map((shape) => (
                      <button
                        key={shape}
                        type="button"
                        onClick={() => setCornerShape(shape)}
                        className={`rounded-2xl border px-3 py-4 text-sm font-bold capitalize transition hover:-translate-y-0.5 ${
                          cornerShape === shape
                            ? "border-cyan-400 bg-cyan-50 text-cyan-700 ring-4 ring-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-100"
                            : "border-slate-200 bg-white/60 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                        }`}
                      >
                        {shape.replace("-", " ")}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="rounded-[2.5rem] border border-white/70 bg-white/75 p-4 shadow-2xl shadow-violet-200/50 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.07] dark:shadow-violet-950/40 sm:p-6 lg:sticky lg:top-6">
            <div className={`rounded-[2rem] bg-gradient-to-br ${activePreset.accent} p-1 shadow-2xl shadow-violet-500/20`}>
              <div className="rounded-[1.75rem] bg-white p-5 dark:bg-slate-950">
                <div className="flex items-center justify-between gap-4 pb-5">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Preview</p>
                    <h3 className="text-2xl font-black">Download-ready PNG</h3>
                  </div>
                  <div className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200">
                    {isReady ? "Ready" : "Loading"}
                  </div>
                </div>

                <div className="grid place-items-center rounded-[1.5rem] border border-slate-100 bg-[linear-gradient(135deg,#f8fafc_25%,transparent_25%),linear-gradient(225deg,#f8fafc_25%,transparent_25%),linear-gradient(45deg,#f8fafc_25%,transparent_25%),linear-gradient(315deg,#f8fafc_25%,#ffffff_25%)] bg-[length:22px_22px] bg-[position:11px_0,11px_0,0_0,0_0] p-5 dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_25%,transparent_25%),linear-gradient(225deg,rgba(255,255,255,0.05)_25%,transparent_25%),linear-gradient(45deg,rgba(255,255,255,0.05)_25%,transparent_25%),linear-gradient(315deg,rgba(255,255,255,0.05)_25%,rgba(15,23,42,0.9)_25%)]">
                  <div className="rounded-[1.25rem] bg-white p-3 shadow-xl shadow-slate-200/70 dark:shadow-black/40" ref={previewRef} aria-label="Generated QR code preview" />
                </div>

                <button
                  type="button"
                  onClick={downloadQrCode}
                  disabled={!isReady}
                  className="mt-5 w-full rounded-2xl bg-slate-950 px-6 py-4 text-base font-black text-white shadow-xl shadow-slate-400/30 transition hover:-translate-y-0.5 hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:shadow-black/30 dark:hover:bg-violet-200"
                >
                  Download PNG
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                ["Format", "PNG"],
                ["Size", "300px"],
                ["Quality", "H level"],
              ].map(([label, stat]) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{label}</p>
                  <p className="mt-1 text-lg font-black">{stat}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
