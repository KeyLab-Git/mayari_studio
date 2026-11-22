"use client";

import { useId, useState } from "react";
import { HiOutlineComputerDesktop, HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import type { DeviceRequirements, Game, GamePlatform } from "@/data/dummyData";

const requirementLabels: { key: keyof DeviceRequirements; label: string }[] = [
  { key: "os", label: "Operating system" },
  { key: "processor", label: "Processor" },
  { key: "memory", label: "Memory" },
  { key: "graphics", label: "Graphics" },
  { key: "directX", label: "DirectX" },
  { key: "storage", label: "Storage" },
  { key: "input", label: "Input" },
];

const platforms = [
  { id: "pc", label: "PC", Icon: HiOutlineComputerDesktop },
  { id: "mobile", label: "Mobile", Icon: HiOutlineDevicePhoneMobile },
] as const;

export default function GameRequirements({ game }: { game: Game }) {
  const [selectedPlatform, setSelectedPlatform] = useState<GamePlatform>("pc");
  const panelId = useId();
  const requirements = game.requirements?.[selectedPlatform];
  const platformLabel = selectedPlatform === "pc" ? "PC" : "Mobile";
  const labels = selectedPlatform === "mobile"
    ? requirementLabels.filter(({ key }) => key !== "directX")
    : requirementLabels;

  return (
    <section id="requirements" aria-labelledby="requirements-title" className="mt-16 scroll-mt-32 border-t border-[#353535] pt-10 md:mt-24">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <h2 id="requirements-title" className="text-3xl sm:text-4xl">System requirements</h2>
        <div role="group" aria-label="Requirements platform" className="inline-flex gap-1 border border-[#353535] bg-[#111111] p-1">
          {platforms.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={selectedPlatform === id}
              aria-controls={panelId}
              onClick={() => setSelectedPlatform(id)}
              className={`flex min-h-11 cursor-pointer items-center gap-2 px-4 py-2 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3FF04] ${selectedPlatform === id ? "bg-[#E3FF04] text-black" : "text-[#AAAAB0] hover:bg-white/5 hover:text-white"}`}
            >
              <Icon aria-hidden="true" className="h-5 w-5" />
              {label}
            </button>
          ))}
        </div>
      </div>
      <div id={panelId} role="region" aria-label={`${platformLabel} system requirements`} aria-live="polite">
      {requirements ? (
        <>
          <p className="mt-4 text-base leading-7 text-[#AAAAB0]">
            Check your device against the {requirements.estimated ? "estimated " : ""}requirements for {requirements.label}.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {(["minimum", "recommended"] as const).map((level) => (
              <div key={level} className="border border-[#353535] bg-[#111111] p-5 sm:p-8">
                <h3 className="text-xl text-[#E3FF04]">
                  {level === "minimum" ? "Minimum" : "Recommended"}
                  {requirements.estimated && <span className="ml-2 text-sm text-[#AAAAB0]">(estimated)</span>}
                </h3>
                <dl className="mt-6 space-y-5 text-base">
                  {labels.map(({ key, label }) => (
                    <div key={key} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-4">
                      <dt className="text-[#AAAAB0]">{label}</dt>
                      <dd>{requirements[level]?.[key] ?? "To be announced"}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          {(requirements.note || requirements.sourceUrl) && (
            <p className="mt-6 max-w-3xl text-sm leading-6 text-[#AAAAB0]">
              {requirements.note}{" "}
              {requirements.sourceUrl && (
                <a href={requirements.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[#E3FF04] underline-offset-4 hover:underline">
                  View requirements on itch.io
                </a>
              )}
            </p>
          )}
        </>
      ) : (
        <div className="mt-8 border border-[#353535] bg-[#111111] p-6 sm:p-8">
          <h3 className="text-xl text-[#E3FF04]">To be announced</h3>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#AAAAB0]">
            {platformLabel} availability and minimum and recommended device specifications for {game.title} will be shared before release.
          </p>
        </div>
      )}
      </div>
    </section>
  );
}
