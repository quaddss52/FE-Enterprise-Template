"use client";
import { useStore } from "@/store";
import clsx from "clsx";
import { Car, Egg, LifeBuoy, SprayCan, Waypoints, Wrench } from "lucide-react";
import { useCallback } from "react";
const list = [
  { name: "Auto Repair", icon: <Wrench size={14} /> },
  { name: "Tire & Wheel", icon: <LifeBuoy size={14} /> },
  { name: "Oil & Lube", icon: <Egg size={14} /> },
  { name: "Wrap & Detailing", icon: <Car size={14} /> },
  { name: "Tint Shop", icon: <SprayCan size={14} /> },
  { name: "Other", icon: <Waypoints size={14} /> },
];
export default function BusinessServices() {
  const { onboardingStepsFormData, setOnboardingStepsFormData } = useStore();

  const handleSelectService = useCallback(
    (service: string) => {
      const existing = [...(onboardingStepsFormData.servicesOffered || [])];
      if (existing?.includes(service)) {
        const filtered = existing.filter((item) => item !== service);
        setOnboardingStepsFormData({
          ...onboardingStepsFormData,
          servicesOffered: filtered,
        });
      } else {
        setOnboardingStepsFormData({
          ...onboardingStepsFormData,
          servicesOffered: [
            ...(onboardingStepsFormData.servicesOffered || []),
            service,
          ],
        });
      }
    },
    [onboardingStepsFormData]
  );
  return (
    <div className="flex flex-col gap-5">
      <p className="text-xl font-semibold">How do you operate your garage?</p>

      <div className="flex items-end gap-5">
        <div className="flex flex-col gap-1 w-full lg:w-[60%]">
          <div className="grid gap-3 grid-cols-2">
            {list.map((item, index) => (
              <div
                className={clsx(
                  "p-3 rounded-xl transition-all ease-in-out hover:shadow-md cursor-pointer border bg-white flex flex-col gap-4 border-[1.5px]",
                  onboardingStepsFormData.servicesOffered?.includes(
                    item.name
                  ) && "border-primary1"
                )}
                key={index}
                onClick={() => {
                  handleSelectService(item.name);
                }}
              >
                <div
                  className={clsx(
                    "p-2 rounded-full bg-light-grey w-fit",
                    onboardingStepsFormData.servicesOffered?.includes(
                      item.name
                    ) && "text-primary1"
                  )}
                >
                  {item.icon}
                </div>
                <p className="text-sm text-mid-grey font-semibold">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
