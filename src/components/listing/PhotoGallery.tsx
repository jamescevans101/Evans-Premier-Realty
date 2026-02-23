'use client'

import { useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X, Grid2X2, Maximize2 } from 'lucide-react'

interface PhotoGalleryProps {
  photos: string[]
  address: string
}

export function PhotoGallery({ photos, address }: PhotoGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [showGrid, setShowGrid] = useState(false)

  const open  = (i: number) => setLightboxIndex(i)
  const close = () => setLightboxIndex(null)

  const prev = useCallback(() => {
    setLightboxIndex(i => (i === null ? 0 : (i - 1 + photos.length) % photos.length))
  }, [photos.length])

  const next = useCallback(() => {
    setLightboxIndex(i => (i === null ? 0 : (i + 1) % photos.length))
  }, [photos.length])

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape')     close()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightboxIndex, prev, next])

  if (!photos.length) {
    return (
      <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
        No photos available
      </div>
    )
  }

  const primaryPhoto = photos[0]
  const sidePhotos   = photos.slice(1, 5)

  return (
    <>
      {/* ── Gallery grid ── */}
      <div className="relative rounded-xl overflow-hidden bg-gray-900">
        {showGrid ? (
          /* All-photos grid */
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 max-h-[80vh] overflow-y-auto">
            {photos.map((src, i) => (
              <button
                key={src}
                onClick={() => { setShowGrid(false); open(i) }}
                className="relative aspect-video overflow-hidden focus:outline-none"
              >
                <Image
                  src={src}
                  alt={`${address} — photo ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-200"
                />
              </button>
            ))}
          </div>
        ) : (
          /* Hero + side strip */
          <div className="grid grid-cols-4 grid-rows-2 gap-1 h-72 sm:h-96 lg:h-[480px]">
            {/* Primary photo — takes left 2 cols, full height */}
            <button
              className="col-span-2 row-span-2 relative overflow-hidden focus:outline-none"
              onClick={() => open(0)}
            >
              <Image
                src={primaryPhoto}
                alt={`${address} — main photo`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover hover:scale-105 transition-transform duration-300"
                priority
              />
            </button>

            {/* Side photos — right 2 cols, 2 rows × 2 cols = 4 slots */}
            {sidePhotos.map((src, i) => (
              <button
                key={src}
                className="relative overflow-hidden focus:outline-none"
                onClick={() => open(i + 1)}
              >
                <Image
                  src={src}
                  alt={`${address} — photo ${i + 2}`}
                  fill
                  sizes="25vw"
                  className="object-cover hover:scale-105 transition-transform duration-200"
                />
              </button>
            ))}

            {/* Empty slots if < 4 side photos */}
            {Array.from({ length: 4 - sidePhotos.length }).map((_, i) => (
              <div key={`empty-${i}`} className="bg-gray-800" />
            ))}
          </div>
        )}

        {/* Action buttons */}
        <div className="absolute bottom-3 right-3 flex gap-2">
          {!showGrid && photos.length > 5 && (
            <button
              onClick={() => setShowGrid(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 hover:bg-white text-gray-800 rounded-lg text-xs font-semibold shadow transition-colors"
            >
              <Grid2X2 className="w-3.5 h-3.5" />
              {photos.length} Photos
            </button>
          )}
          {showGrid && (
            <button
              onClick={() => setShowGrid(false)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 hover:bg-white text-gray-800 rounded-lg text-xs font-semibold shadow transition-colors"
            >
              <X className="w-3.5 h-3.5" /> Close
            </button>
          )}
          <button
            onClick={() => open(0)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 hover:bg-white text-gray-800 rounded-lg text-xs font-semibold shadow transition-colors"
            aria-label="Open fullscreen gallery"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ── Lightbox ── */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={close}
        >
          {/* Image */}
          <div
            className="relative w-full max-w-5xl max-h-[90vh] mx-4"
            onClick={e => e.stopPropagation()}
          >
            <Image
              src={photos[lightboxIndex]}
              alt={`${address} — photo ${lightboxIndex + 1} of ${photos.length}`}
              width={1200}
              height={800}
              className="object-contain max-h-[80vh] w-full rounded-lg"
              priority
            />
            <p className="text-center text-white/60 text-sm mt-2">
              {lightboxIndex + 1} / {photos.length}
            </p>
          </div>

          {/* Prev / Next */}
          {photos.length > 1 && (
            <>
              <button
                onClick={e => { e.stopPropagation(); prev() }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/25 text-white rounded-full transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <button
                onClick={e => { e.stopPropagation(); next() }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/25 text-white rounded-full transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </>
          )}

          {/* Close */}
          <button
            onClick={close}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/25 text-white rounded-full transition-colors"
            aria-label="Close gallery"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Thumbnail strip */}
          {photos.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 max-w-lg overflow-x-auto px-4">
              {photos.map((src, i) => (
                <button
                  key={src}
                  onClick={e => { e.stopPropagation(); setLightboxIndex(i) }}
                  className={`flex-shrink-0 w-14 h-10 relative rounded overflow-hidden border-2 transition-colors ${
                    i === lightboxIndex ? 'border-light-blue' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Thumbnail ${i + 1}`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  )
}
