"use client";

import { useState } from "react";
import Image from "next/image";
import { experienceItems, ExperienceItem } from "@/lib/experience";
import { sessionItems, SessionItem } from "@/lib/experience-sessions";

export function ExperienceContent() {
  const [activeTab, setActiveTab] = useState<"work" | "sessions">("work");

  return (
    <div className="w-full">
      {/* Horizontal Pill Selector */}
      <div className="flex items-center justify-start mb-12">
        <div className="inline-flex p-1.5 rounded-full bg-foreground/5 border border-foreground/15">
          <button
            type="button"
            onClick={() => setActiveTab("work")}
            className={`px-6 py-2.5 rounded-full text-base sm:text-lg font-medium transition-all duration-300 cursor-pointer ${activeTab === "work"
              ? "bg-accent text-accent-foreground shadow-sm font-semibold"
              : "text-foreground/65 hover:text-foreground"
              }`}
          >
            Full Time / Internships
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("sessions")}
            className={`px-6 py-2.5 rounded-full text-base sm:text-lg font-medium transition-all duration-300 cursor-pointer ${activeTab === "sessions"
              ? "bg-accent text-accent-foreground shadow-sm font-semibold"
              : "text-foreground/65 hover:text-foreground"
              }`}
          >
            Sessions / Workshops
          </button>
        </div>
      </div>

      {/* Tab 1: Full Time & Internships */}
      {activeTab === "work" && (
        <div className="space-y-12">
          {experienceItems.map((item: ExperienceItem) => (
            <div
              key={item.slug}
              className="border-t border-foreground/15 pt-10 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    {item.company}
                  </h2>
                  <p className="text-lg sm:text-xl font-semibold text-foreground/85 mt-1">
                    {item.role}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1 text-xs sm:text-sm font-semibold rounded-full bg-foreground/10 text-foreground">
                    {item.type}
                  </span>
                  <span className="text-sm sm:text-base font-normal text-foreground/65">
                    {item.period}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-base sm:text-lg font-normal text-foreground/75 leading-relaxed">
                {item.overview}
              </p>

              <div className="mt-6">
                <h3 className="font-heading text-base sm:text-lg font-bold mb-3 text-foreground tracking-tight">
                  Key Achievements & Responsibilities
                </h3>
                <ul className="list-disc pl-6 space-y-2">
                  {item.achievements.map((achievement, i) => (
                    <li
                      key={i}
                      className="text-sm sm:text-base font-normal text-foreground/75 leading-relaxed"
                    >
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Sessions & Workshops */}
      {activeTab === "sessions" && (
        <div className="space-y-20">
          {sessionItems.map((item: SessionItem) => (
            <div
              key={item.slug}
              className="first:pt-0"
            >
              {/* Title: [TYPE] Title */}
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                <span className="text-foreground/60 font-semibold">[{item.type}]</span>{" "}
                {item.title}
              </h2>

              {/* Date */}
              <p className="mt-1.5 text-sm sm:text-base text-foreground/65 font-normal">
                {item.date}
              </p>

              {/* Image Grid: 1 large hero + 2 side-by-side (50% scale, centered) */}
              {item.images.length > 0 && (
                <div className="mt-6 w-1/2 mx-auto flex flex-col gap-2">
                  {/* Hero Image */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl">
                    <Image
                      src={item.images[0]}
                      alt={`${item.title} — photo 1`}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 40vw, 450px"
                      className="object-cover rounded-xl"
                    />
                  </div>

                  {/* Two side-by-side images */}
                  {item.images.length > 1 && (
                    <div className="grid grid-cols-2 gap-2">
                      {item.images.slice(1, 3).map((img, i) => (
                        <div key={i} className="relative w-full aspect-[5/4] overflow-hidden rounded-xl">
                          <Image
                            src={img}
                            alt={`${item.title} — photo ${i + 2}`}
                            fill
                            sizes="(max-width: 768px) 25vw, (max-width: 1200px) 20vw, 225px"
                            className="object-cover rounded-xl"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Description */}
              <p className="mt-6 text-base sm:text-lg font-normal text-foreground/75 leading-relaxed italic">
                {item.description}
              </p>

              {/* View on LinkedIn link */}
              {item.linkedinPostLink && (
                <a
                  href={item.linkedinPostLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-sm sm:text-base font-normal text-foreground/65 hover:text-foreground transition-colors"
                >
                  View on LinkedIn →
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
