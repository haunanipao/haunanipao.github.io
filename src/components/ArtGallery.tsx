import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import { artworks } from "../data/portfolioData";

const filters = ["All", "Traditional", "Digital"] as const;
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";
const control = `inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm font-bold uppercase text-main transition-colors hover-social ${focusRing}`;

const seriesControl = `inline-flex size-11 items-center justify-center rounded-full text-main transition-colors hover:bg-glass-12 hover-social ${focusRing}`;

export function ArtGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const gallery = useRef<HTMLDivElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const openedTile = useRef<string | null>(null);

  const visiblePieces = artworks.filter((piece) => filter === "All" || piece.medium === filter);
  const index = visiblePieces.findIndex((piece) => piece.id === selectedId);
  const selected = visiblePieces[index];
  const images = selected ? [selected, ...(selected.additionalImages ?? [])] : [];
  const activeImage = images[imageIndex];
  const detailOpen = Boolean(selected);

  useLayoutEffect(() => {
    if (detailOpen) {
      backButton.current?.focus({ preventScroll: true });
      gallery.current?.scrollIntoView({ block: "start" });
    } else if (openedTile.current) {
      document.getElementById(`art-tile-${openedTile.current}`)?.focus();
      openedTile.current = null;
    }
  }, [detailOpen]);

  function step(direction: number) {
    const count = visiblePieces.length;
    setImageIndex(0);
    setSelectedId(visiblePieces[(index + direction + count) % count].id);
  }

  function stepImage(direction: number) {
    setImageIndex((current) => (current + direction + images.length) % images.length);
  }

  function handleDetailKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        step(-1);
        break;
      case "ArrowRight":
        event.preventDefault();
        step(1);
        break;
      case "Escape":
        event.preventDefault();
        setSelectedId(null);
        break;
    }
  }

  return (
    <div ref={gallery} className="w-full scroll-mt-24">
      {selected && activeImage ? (
        <div onKeyDown={handleDetailKeys}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button ref={backButton} type="button" className={control} onClick={() => setSelectedId(null)}>
              <ArrowLeft size={18} aria-hidden="true" /> Back to gallery
            </button>
            <p className="text-sm text-alt" aria-live="polite">
              <span className="sr-only">{selected.title}, </span>
              {index + 1} of {visiblePieces.length}
            </p>
          </div>

          <div className="grid items-start gap-6 md:grid-cols-[3fr_2fr] lg:gap-8">
            <div>
              {images.length > 1 && (
                <div
                  role="group"
                  aria-label="Series images"
                  className="mb-2 flex flex-wrap items-center justify-center"
                  onKeyDown={(event) => {
                    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
                    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                      event.preventDefault();
                      stepImage(event.key === "ArrowLeft" ? -1 : 1);
                    }
                  }}
                >
                  <p className="sr-only" aria-live="polite">
                    Image {imageIndex + 1} of {images.length}, {activeImage.alt}
                  </p>
                  <button type="button" aria-label="Previous image" className={seriesControl} onClick={() => stepImage(-1)}>
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  {images.map((image, position) => (
                    <button
                      key={image.src}
                      type="button"
                      aria-label={image.alt}
                      aria-pressed={position === imageIndex}
                      className={seriesControl}
                      onClick={() => setImageIndex(position)}
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-2.5 rounded-full bg-current ${position === imageIndex ? "w-5" : "w-2.5 opacity-60"}`}
                      />
                    </button>
                  ))}
                  <button type="button" aria-label="Next image" className={seriesControl} onClick={() => stepImage(1)}>
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              )}
              <motion.div
                key={activeImage.src}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.18 }}
                className={`mx-auto overflow-hidden bg-card ${selected.id === "caterday" ? "" : "rounded-2xl"}`}
                style={{
                  aspectRatio: `${activeImage.width} / ${activeImage.height}`,
                  width: `${selected.detailWidthPercent ?? 100}%`,
                }}
              >
                <img src={activeImage.src} alt={activeImage.alt} width={activeImage.width} height={activeImage.height} className="block h-auto w-full rounded-[inherit]" />
              </motion.div>
            </div>

            <div>
              <motion.div
                key={selected.id}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.18 }}
              >
                <p className="inline-flex rounded-xl bg-glass-12 px-3 py-1 text-sm text-secondary">{selected.medium}</p>
                <h3 className="mt-4 font-brand text-3xl font-bold text-main">{selected.title}</h3>
                <p className="mt-3 font-reading text-lg text-alt">{selected.description}</p>
                {(selected.materials || selected.practicing) && (
                  <dl className="mt-6 space-y-2 border-t border-white/20 pt-4 font-reading text-alt">
                    {selected.materials && (
                      <div>
                        <dt className="inline font-semibold text-main">Materials / tools</dt>
                        <dd className="inline"> · {selected.materials}</dd>
                      </div>
                    )}
                    {selected.practicing && (
                      <div>
                        <dt className="inline font-semibold text-main">Practicing</dt>
                        <dd className="inline"> · {selected.practicing}</dd>
                      </div>
                    )}
                  </dl>
                )}
              </motion.div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" className={control} onClick={() => step(-1)}>
                  <ChevronLeft size={18} aria-hidden="true" /> Previous artwork
                </button>
                <button type="button" className={control} onClick={() => step(1)}>
                  Next artwork <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div role="group" aria-label="Filter artwork by medium" className="flex flex-wrap gap-3">
              {filters.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`${control} aria-pressed:border-[var(--primary)] aria-pressed:bg-glass-12`}
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <a
              href="https://www.instagram.com/nanicured/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${control} ml-auto`}
            >
              <Instagram size={18} aria-hidden="true" /> My Instagram
            </a>
          </div>

          <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
            {visiblePieces.map((piece) => {
              const cover = piece.cover ?? piece;
              return (
                <button
                  key={piece.id}
                  id={`art-tile-${piece.id}`}
                  type="button"
                  onClick={() => {
                    openedTile.current = piece.id;
                    setImageIndex(0);
                    setSelectedId(piece.id);
                  }}
                  className={`group relative mb-3 block w-full break-inside-avoid overflow-hidden bg-card text-left ${piece.id === "caterday" ? "" : "rounded-2xl"} ${focusRing}`}
                >
                  <span className="block rounded-t-[inherit]" style={{ aspectRatio: `${cover.width} / ${cover.height}` }}>
                    <img
                      src={cover.src}
                      alt={cover.alt}
                      width={cover.width}
                      height={cover.height}
                      loading="lazy"
                      className="block h-auto w-full rounded-t-[inherit]"
                    />
                  </span>
                  <span className="block border-t border-white/10 bg-card px-4 py-3">
                    <span className="block font-brand text-lg font-semibold text-main group-hover:text-primary">{piece.title}</span>
                    <span className="block text-sm text-secondary">{piece.medium}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
