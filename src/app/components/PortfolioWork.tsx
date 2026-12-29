
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2 } from "lucide-react";

type DriveVideo = {
  driveId: string;
};

type VideoItem = string | DriveVideo;

const drive = (driveId: string): DriveVideo => ({ driveId });

const categories = {
  voice: {
    title: "Voiceovers",
    videos: [
      drive("1Z8W5M5Xi8NMy6UrwOpHaG3tyME7jPoE0"),
      drive("1SdWAR9OBsswZbyZqIihevK15ZvopAk4U"),
      drive("1ckOb3OLM_WXJ4d9D0sT9UQCV_wIHBk2O"),
      drive("1kmlH_Hg6W2mHedJNa1k3k3BpS9AjGx34"),
    ],
  },
  emcee: {
    title: "Wedding Emcee",
    videos: [
  drive("1CeE-xJgnQ-_3ZUB_jTmYL3ink0PKyaQ8"), // 1st
  drive("1rA5F6wD6l2BslL5Lyw2Vc19Nt0QXfCTJ"), // 2nd
  drive("1aJ1tnXXyKV-3gJwtZfjuJpk5pivHaZ6-"), // 3rd
  drive("1DYGiGrGopTPBBrIa1QL7MrUNmslkFmmg"), // 4th
],
  },
  realestate: {
    title: "Real Estate",
    videos: [
      drive("1SLIkjUB5F0QgFV2qQaXFktOCs8KibSiy"),
      drive("1aC0PasRrgmTlxcbpIveWHOEe9OA7qe_S"),
    ],
  },
  anchoring: {
    title: "Anchoring",
    videos: [
  drive("1uxDzgaLxecfL3gGy3iwSmE7AtWVMa7xT"), // 1st
  drive("1q_H9mSkPWK9h_sU830-YwJfvJzvMtSrH"), // 2nd
  drive("1_nqva8C-h6Hfn9GjAECfSB3RBxi9dPsn"), // 3rd
  drive("1wWqHnQYWIdLQkzOe408pNwbnzGSE3lJ1"), // 4th
],
  },
  voxpop: {
    title: "Vox Pop",
    videos: [
      drive("1iVghrSs2GrbYpTfSxS5_GolAORrGbYR3"),
      drive("1KOuPpTkkXVhXsRpkrdcWspN2hACc6Yzg"),
      drive("1CEkyghTmdb9CxHWHbfWf7U8ryE8ArB2L"),
      drive("1IGLJF9TP7dZDoOEbw_NqqVkjn2Ukwgt0"),
    ],
  },
};

type CategoryKey = keyof typeof categories;

export default function PortfolioWork() {
  const [active, setActive] = useState<CategoryKey>("voice");
  const [fullscreenVideo, setFullscreenVideo] =
    useState<VideoItem | null>(null);

  const playVideo = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const v = e.currentTarget;
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  const pauseVideo = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    e.currentTarget.pause();
  };

  const isDriveVideo = (video: VideoItem): video is DriveVideo =>
    typeof video !== "string";

  const getDriveThumbnail = (id: string) =>
    `https://drive.google.com/thumbnail?id=${id}&sz=w800`;

  const getDrivePreview = (id: string) =>
    `https://drive.google.com/file/d/${id}/preview`;

  return (
    <section id="portfolio" className="py-16 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="text-center">
          <p className="text-gray-500 tracking-[4px] uppercase text-[10px]">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">
            Featured Work
          </h2>
        </div>

        {/* CATEGORY */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {Object.entries(categories).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setActive(key as CategoryKey)}
              className={`px-5 py-2 rounded-full border transition ${
                active === key
                  ? "bg-white text-black"
                  : "bg-white/5 text-white border-white/10 hover:bg-white/10"
              }`}
            >
              {value.title}
            </button>
          ))}
        </div>

        {/* VIDEOS */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-12"
          >
            <h3 className="text-center text-2xl font-semibold mb-8">
              {categories[active].title}
            </h3>

            <div className="flex justify-center flex-wrap gap-5">
              {categories[active].videos.map((video, i) => (
                <div key={i} className="group relative">
                  {isDriveVideo(video) ? (
                    <button
                      type="button"
                      onClick={() => setFullscreenVideo(video)}
                      className="block relative"
                      aria-label={`Play portfolio video ${i + 1}`}
                    >
                      <img
                        src={getDriveThumbnail(video.driveId)}
                        alt={`${categories[active].title} video ${i + 1}`}
                        loading="lazy"
                        className="
                          w-[160px]
                          md:w-[190px]
                          aspect-[9/16]
                          object-cover
                          rounded-xl
                          border border-white/10
                          bg-black
                          transition-transform duration-300
                          group-hover:scale-[1.03]
                        "
                      />
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="rounded-full bg-black/60 p-4 text-white">
                          ▶
                        </span>
                      </span>
                    </button>
                  ) : (
                    <video
                      src={video}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      poster={
                        video.includes("AVANTIKA EVENT(SHADI)")
                          ? "/thumbnails/emcee2.jpg"
                          : undefined
                      }
                      className="
                        w-[160px]
                        md:w-[190px]
                        aspect-[9/16]
                        object-cover
                        rounded-xl
                        border border-white/10
                        bg-black
                        transition-transform duration-300
                        group-hover:scale-[1.03]
                      "
                      onMouseEnter={playVideo}
                      onMouseLeave={pauseVideo}
                      onClick={() => setFullscreenVideo(video)}
                    />
                  )}

                  <button
                    onClick={() => setFullscreenVideo(video)}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-black/70 p-2 rounded-full"
                    aria-label="Open video"
                  >
                    <Maximize2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* FULLSCREEN */}
      <AnimatePresence>
        {fullscreenVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setFullscreenVideo(null)}
          >
            <button
              onClick={() => setFullscreenVideo(null)}
              className="absolute top-5 right-5 bg-white/10 p-2 rounded-full text-white z-10"
              aria-label="Close video"
            >
              <X size={22} />
            </button>

            {isDriveVideo(fullscreenVideo) ? (
              <iframe
                src={getDrivePreview(fullscreenVideo.driveId)}
                title="Portfolio video"
                allow="autoplay; fullscreen"
                allowFullScreen
                className="w-full max-w-[500px] h-[85vh] rounded-xl border-0"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <video
                src={fullscreenVideo}
                controls
                autoPlay
                playsInline
                className="max-h-[90vh] max-w-full rounded-xl"
                onClick={(e) => e.stopPropagation()}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
