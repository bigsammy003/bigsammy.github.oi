import { useEffect, useMemo, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEYS = {
  theme: "bigsammy-theme",
  gallery: "bigsammy-gallery"
};

const DEFAULT_GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=1200&auto=format&fit=crop"
];

function getStoredTheme() {
  if (typeof window === "undefined") {
    return false;
  }

  return localStorage.getItem(STORAGE_KEYS.theme) === "dark";
}

function getStoredGallery() {
  if (typeof window === "undefined") {
    return DEFAULT_GALLERY_IMAGES;
  }

  try {
    const storedGallery = localStorage.getItem(STORAGE_KEYS.gallery);

    if (!storedGallery) {
      return DEFAULT_GALLERY_IMAGES;
    }

    const parsedGallery = JSON.parse(storedGallery);

    if (!Array.isArray(parsedGallery)) {
      return DEFAULT_GALLERY_IMAGES;
    }

    return parsedGallery.filter(
      (image) => typeof image === "string" && image.length > 0
    );
  } catch {
    return DEFAULT_GALLERY_IMAGES;
  }
}

export default function BigSammyPortfolio() {
  const [darkMode, setDarkMode] = useState(getStoredTheme);
  const [galleryImages, setGalleryImages] = useState(getStoredGallery);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    localStorage.setItem(
      STORAGE_KEYS.theme,
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    localStorage.setItem(
      STORAGE_KEYS.gallery,
      JSON.stringify(galleryImages)
    );
  }, [galleryImages]);

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files || []);

    if (files.length === 0) {
      return;
    }

    files.forEach((file) => {
      if (!file.type.startsWith("image/")) {
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result !== "string") {
          return;
        }

        setGalleryImages((previousImages) => {
          if (previousImages.includes(reader.result)) {
            return previousImages;
          }

          return [...previousImages, reader.result];
        });
      };

      reader.onerror = () => {
        console.error("Failed to read uploaded image.");
      };

      reader.readAsDataURL(file);
    });

    event.target.value = "";
  };

  const removeImage = (indexToRemove) => {
    setGalleryImages((previousImages) =>
      previousImages.filter((_, index) => index !== indexToRemove)
    );
  };

  const themeClasses = useMemo(
    () => ({
      background: darkMode
        ? "bg-[#0f0f0f] text-white"
        : "bg-[#f8f5ef] text-[#1d1d1d]",
      header: darkMode
        ? "bg-black/70 border-white/10"
        : "bg-[#f8f5ef]/80 border-black/5",
      mutedText: darkMode ? "text-white/60" : "text-black/60",
      subtleText: darkMode ? "text-white/50" : "text-black/50",
      card: darkMode
        ? "bg-[#141414] border-white/10"
        : "bg-white border-black/5",
      imageCard: darkMode ? "bg-[#1a1a1a]" : "bg-white",
      button: darkMode
        ? "border-white/20 hover:bg-white/10"
        : "border-black/10 hover:bg-black/5",
      footer: darkMode ? "border-white/10" : "border-black/10"
    }),
    [darkMode]
  );

  return (
    <div
      className={`${themeClasses.background} min-h-screen overflow-x-hidden font-sans transition-colors duration-500`}
    >
      <header
        className={`${themeClasses.header} fixed left-0 top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-500`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-light uppercase tracking-[0.3em]">
            BIG SAMMY
          </h1>

          <nav className="flex items-center gap-6 text-sm uppercase tracking-[0.2em]">
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setDarkMode((previous) => !previous)}
              className={`${themeClasses.button} rounded-full border p-2 transition duration-300`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a href="#home" className="transition hover:opacity-60">
              Home
            </a>

            <a href="#gallery" className="transition hover:opacity-60">
              Gallery
            </a>
          </nav>
        </div>
      </header>

      <section
        id="home"
        className="relative flex h-screen items-center justify-center overflow-hidden"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-woman-walking-through-a-modern-building-1564316521318?download=1080p"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 px-6 text-center text-white">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] opacity-90">
            Creative Portfolio
          </p>

          <h2 className="mb-6 text-6xl font-extralight tracking-[0.15em] md:text-8xl">
            BIG SAMMY
          </h2>

          <p className="mx-auto max-w-xl text-lg font-light leading-relaxed opacity-90 md:text-xl">
            Elegant visuals, timeless creativity, and luxury-inspired storytelling.
          </p>

          <a
            href="#gallery"
            className="mt-10 inline-block border border-white px-8 py-4 text-sm uppercase tracking-[0.2em] transition duration-300 hover:bg-white hover:text-black"
          >
            Explore Gallery
          </a>
        </div>
      </section>

      <section className="px-6 py-28 transition-colors duration-500">
        <div className="mx-auto max-w-4xl text-center">
          <p className={`${themeClasses.subtleText} mb-5 text-sm uppercase tracking-[0.3em]`}>
            About
          </p>

          <h3 className="mb-8 text-4xl font-light leading-tight md:text-6xl">
            Minimal. Elegant. Luxury.
          </h3>

          <p className={`${themeClasses.mutedText} text-lg font-light leading-9`}>
            Welcome to the world of Big Sammy — a refined portfolio inspired by
            modern editorial design, luxury aesthetics, and artistic expression.
            Every frame tells a story crafted with simplicity, emotion, and timeless
            visual appeal.
          </p>
        </div>
      </section>

      <section
        id="gallery"
        className="px-6 pb-28 transition-colors duration-500"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={`${themeClasses.subtleText} mb-3 text-sm uppercase tracking-[0.3em]`}>
                Selected Works
              </p>

              <h3 className="text-4xl font-light md:text-5xl">Gallery</h3>
            </div>

            <p className={`${themeClasses.mutedText} max-w-md leading-7`}>
              A curated collection of modern visuals inspired by fashion,
              lifestyle, architecture, and premium creative direction.
            </p>
          </div>

          <div
            className={`${themeClasses.card} mb-12 rounded-3xl border p-6 transition duration-500`}
          >
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h4 className="mb-2 text-2xl font-light">
                  Admin Upload Gallery
                </h4>

                <p className={`${themeClasses.mutedText} text-sm leading-6`}>
                  Upload portfolio images instantly and manage your creative collection.
                </p>
              </div>

              <label
                className={`${themeClasses.button} cursor-pointer rounded-2xl border px-6 py-4 text-xs uppercase tracking-[0.2em] transition duration-300`}
              >
                Upload Images

                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className={`${themeClasses.imageCard} group relative overflow-hidden rounded-3xl shadow-lg transition duration-500`}
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  loading="lazy"
                  className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute right-4 top-4 rounded-full bg-black/70 px-4 py-2 text-xs uppercase tracking-[0.15em] text-white opacity-0 transition duration-300 group-hover:opacity-100"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer
        className={`${themeClasses.footer} border-t px-6 py-10 transition-colors duration-500`}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <h4 className="text-sm uppercase tracking-[0.3em]">BIG SAMMY</h4>

          <p className={`${themeClasses.subtleText} text-center text-sm`}>
            Luxury portfolio experience inspired by modern editorial aesthetics.
          </p>
        </div>
      </footer>
    </div>
  );
}
