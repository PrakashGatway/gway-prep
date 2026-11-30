"use client";

import { useGlobal } from "@/hooks/AppStateContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PopupModal from "./popupModel";

export default function PricingSection({ plans, slug }: { plans: any; slug?: string }) {
  const { userInfo } = useGlobal();
  const router = useRouter();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const {
    testimonial = "",
    pricing_plans = [],
    content_features = [],
    access_features = [],
  } = plans || {};

  const getDashboardDestination = (url: unknown) => {
    const dashboardBase = "https://dashboard.ooshasprep.com/";
    const configuredRoute = String(url ?? "").trim();
    const missingRoute = !configuredRoute || ["undefined", "null"].includes(configuredRoute.toLowerCase());

    if (missingRoute) {
      const destination = new URL(dashboardBase);
      const category = String(slug || "").split("-")[0];
      if (category) destination.searchParams.set("cat", category);
      destination.searchParams.set("r", "course");
      return destination.href;
    }

    const resourceUrl = new URL(configuredRoute, dashboardBase);
    return new URL(
      resourceUrl.pathname + resourceUrl.search + resourceUrl.hash,
      dashboardBase,
    ).href;
  };

  const navigateToMockTest = async (route: unknown) => {
    const destination = getDashboardDestination(route);
    const authenticatedUser = await userInfo();
    if (authenticatedUser) {
      window.location.assign(destination);
      return;
    }

    router.push("/auth?redirect=" + encodeURIComponent(destination));
  };
  const handlePlanButtonClick = (plan: any) => {
    if (plan.buttonAction === "Popup") {
      setIsPopupOpen(true);
      return;
    }

    if (plan.buttonAction === "Custom URL") {
      const url = String(plan.buttonUrl ?? "").trim();
      if (url) window.location.assign(url);
      return;
    }

    void navigateToMockTest(plan.buttonUrl);
  };
  const planItems = Array.isArray(plans) ? plans : pricing_plans;
  const features = [...content_features, ...access_features]
    .map((item: any) => (typeof item === "string" ? item : item.feature || ""))
    .filter(Boolean);

  return (
    <>
      <section className="pt-12 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-xl md:text-3xl font-bold leading-relaxed text-[#333]">
              {testimonial ? (
                // testimonial
                <div
                  dangerouslySetInnerHTML={{
                    __html: testimonial || "",
                  }}
                  className="text-center  font-bold"
                />
              ) : (
                <>
                  <span className="text-[#FF6B45]">"Ooshash Prep</span> gets
                  rave reviews from students, many of whom have improved their
                  GRE score with this flexible and{" "}
                  <span className="text-[#FF6B45]">affordable plan."</span>
                </>
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end">
            {planItems.map((plan: any, index: number) => {
              const isHighlighted =
                plan.is_highlighted === true || plan.is_highlighted === "true";

              return (
                <div
                  key={index}
                  className={`relative rounded-[24px] bg-white transition-all duration-300
                ${
                  isHighlighted
                    ? "border-2 border-[#FF6B45] shadow-2xl lg:-translate-y-8"
                    : index === 2
                      ? "border-2 border-[#CFE2FF]"
                      : "border-2 border-[#DCE7DF]"
                }`}
                >
                  {/* Bundle Offer */}
                  {plan.bundle_offer && (
                    <p className="absolute -top-7 right-2 text-[12px] font-semibold text-[#FF6B45]">
                      {plan.bundle_offer}
                    </p>
                  )}

                  <div className="p-4">
                    <div
                      className={`rounded-2xl border p-5 mb-4 ${
                        isHighlighted
                          ? "border-[#FFD6CA] bg-[#FFF8F5]"
                          : "border-gray-200 bg-[#FAFAFA]"
                      }`}
                    >
                      <h3 className="text-[22px] font-bold text-[#444]">
                        {plan.plan_name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {plan.subtitle}
                      </p>
                    </div>

                    {/* Features */}

                    <div
                      dangerouslySetInnerHTML={{
                        __html: plan.content_data || "",
                      }}
                      className="
                        [&_h2]:text-3xl [&_h2]:md:text-4xl [&_h2]:font-bold [&_h2]:mb-5
                        [&_h3]:text-2xl [&_h3]:md:text-3xl [&_h3]:font-semibold [&_h3]:mb-4

                        [&_p]:text-base [&_p]:md:text-lg [&_p]:leading-8 [&_p]:text-gray-700 [&_p]:mb-4

                        [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-2
                        [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-2
                        [&_li]:text-base [&_li]:leading-8 

                        [&_strong]:font-bold
                        [&_em]:italic

                        [&_a]:text-[#240dbd] [&_a]:underline
                        [&_a_*]:text-[#240dbd]
                      "
                    />

                    {/* <ul className="mt-6 space-y-2">
                      {features.map((item: string, i: number) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[14px] text-[#666]"
                        >
                          <span
                            className={`mt-[7px] h-[5px] min-w-[5px] rounded-full ${
                              isHighlighted ? "bg-[#FF6B45]" : "bg-gray-400"
                            }`}
                          />

                          <span>{item}</span>
                        </li>
                      ))}
                    </ul> */}

                    {/* Pricing is intentionally hidden on public test-preparation pages. */}

                    {/* Button */}
                    <button
                      onClick={() => handlePlanButtonClick(plan)}
                      className={`mt-4 w-full rounded-3xl py-3 cursor-pointer font-semibold transition
              ${
                isHighlighted
                  ? "bg-[#FF6B45] text-white hover:bg-[#F15B2F]"
                  : "bg-[#F4F4F4] text-[#333] hover:bg-gray-200"
              }`}
                    >
                      {plan?.buttonText || "Sign Up"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <PopupModal isPopupOpen={isPopupOpen} setIsPopupOpen={setIsPopupOpen} />
    </>
  );
}
