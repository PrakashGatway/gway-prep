import React from "react";

const bandLevels = [
  [
    9,
    "Expert",
    "Uses English fluently and accurately with full understanding.",
  ],
  [
    8,
    "Very good",
    "Handles complex language well with occasional minor errors.",
  ],
  [7, "Good", "Uses English effectively in most situations with some errors."],
  [
    6,
    "Competent",
    "Communicates effectively in familiar situations despite some errors.",
  ],
  [5, "Modest", "Understands the main meaning but makes frequent mistakes."],
  [
    4,
    "Limited",
    "Communicates in familiar situations with frequent difficulties.",
  ],
  [
    3,
    "Extremely limited",
    "Understands and uses only basic language in familiar contexts.",
  ],
  [
    2,
    "Intermittent",
    "Uses isolated words and simple phrases for immediate needs.",
  ],
  [1, "Non-user", "Has very little ability to use English beyond a few words."],
  [0, "No attempt", "No assessable language was provided."],
] as const;

export default function IeltsCountryScoreCalculator({
  mockUrl,
}: { mockUrl?: string } = {}) {
  const validMockUrl =
    typeof mockUrl === "string" && /^(\/(?!\/)|https?:\/\/)/i.test(mockUrl)
      ? mockUrl
      : "";
  return (
    <section
      id="ielts-score-calculator"
      className="bg-[#f8f8f8] py-10 sm:py-12"
    >
      <div className="mx-auto w-full max-w-7xl px-4 lg:px-2">
        <h2 className="text-2xl font-bold leading-tight text-[#101010] sm:text-4xl">
          IELTS Band Scores and Skill Levels
        </h2>
        <p className="mt-3 max-w-4xl text-base leading-relaxed text-[#333333]">
          Understand what each IELTS band represents on the shared 0 to 9
          scoring scale.
        </p>
        <div className="mt-6 isolate overflow-hidden rounded-[18px] border border-[#dfcfc5] bg-white">
          <div className="overflow-x-auto">
            <table
              className="w-full border-0! border-separate border-spacing-0 rounded-none! overflow-visible! text-left text-sm text-[#333333] sm:text-base [&_th]:border-0! [&_td]:border-0! [&_tbody_tr:not(:last-child)>*]:border-b! [&_tbody_tr:not(:last-child)>*]:border-[#eadfd8]!"
            >
              <thead className="rounded-none! bg-[#30343a]! text-white!">
                <tr>
                  <th scope="col" className="px-4! py-3! sm:px-6!">
                    Band
                  </th>
                  <th scope="col" className="px-4! py-3! sm:px-6!">
                    Skill level
                  </th>
                  <th scope="col" className="px-4! py-3! sm:px-6!">
                    What it means
                  </th>
                </tr>
              </thead>
              <tbody>
                {bandLevels.map(([band, level, description]) => (
                  <tr key={band} className="bg-white even:bg-[#faede7]">
                    <th
                      scope="row"
                      className="px-4! py-3! font-bold text-[#dc0000] sm:px-6!"
                    >
                      {band}
                    </th>
                    <td className="px-4! py-3! font-semibold sm:px-6!">{level}</td>
                    <td className="px-4! py-3! leading-relaxed sm:px-6!">
                      {description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-7 flex flex-col gap-5 rounded-2xl bg-[#393939] px-6 py-6 text-white sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-xl font-bold leading-tight">
              Need to improve your IELTS band?
            </h3>
            <p className="mt-2 text-sm text-[#eeeeee] sm:text-base">
              Take a free mock and find out which skill to focus on next.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {validMockUrl && (
              <a
                href={validMockUrl}
                className="rounded-[999px] bg-[#f36b43] px-6 py-3 text-sm font-semibold text-[#141414] hover:bg-[#ff8059]"
              >
                Start Free Mock Test
              </a>
            )}
            <a
              href="#course-inquiry"
              className="rounded-[999px] border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Schedule a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
