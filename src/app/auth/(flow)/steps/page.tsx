"use client";
import { Button } from "@/components/atoms/button";
import BusinessInformationStep from "@/components/auth/onboardingSteps/businessInformation";
import BusinessServices from "@/components/auth/onboardingSteps/serviceList";
import BusinessStaffingInformation from "@/components/auth/onboardingSteps/staffingInformation";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";

export default function SignUpSteps() {
  const [view, setView] = useState(1);
  const handleNext = () => {
    if (view < 3) {
      setView(view + 1);
    }
  };
  const viewInfo = useMemo(() => {
    switch (view) {
      case 1:
        return {
          header: "First your business information",
          buttonText: "Next",
          icon: <ArrowRight className="mb-[-5px]" size={"14"} />,
          variant: "ghost",
          onClick: () => {
            handleNext();
          },
        };
      case 2:
        return {
          haeader: "Second your staffing information",
          buttonText: "Next",
          icon: <ArrowRight className="mb-[-5px]" size={"14"} />,
          variant: "ghost",
          onClick: () => {
            handleNext();
          },
        };
      case 3:
        return {
          header: "Services Rendered",
          buttonText: "Save",
          icon: undefined,
          variant: "primary",
          onClick: () => {
            handleNext();
          },
        };
      default:
        return {
          header: "",
          buttonText: "Next",
          icon: undefined,
          variant: "ghost",
          onClick: () => {
            handleNext();
          },
        };
    }
  }, [view]);
  return (
    <div className="flex flex-col  h-full justify-between ">
      <div className="p-5 sticky top-0 z-30 lg:text-xl bg-white w-full font-semibold">
        Servicedocks
      </div>
      <div className="h-full flex flex-col gap-5 py-5 px-8 justify-between w-[90%] ">
        <div className="flex flex-col gap-8 xl:gap-12">
          <div className="flex flex-col gap-2">
            <p>
              Welcome, <span className="font-semibold">Melissa</span>
            </p>
            <p className="text-sm text-mid-grey">
              Set up your garage in 3 quick steps- {viewInfo.header}
            </p>
          </div>

          {view === 1 && <BusinessInformationStep />}
          {view === 2 && <BusinessStaffingInformation />}
          {view === 3 && <BusinessServices />}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((step) => (
                <div
                  className={clsx(
                    step <= view ? "bg-primary1" : "bg-light-grey",
                    "h-2 rounded-full w-16"
                  )}
                  key={step}
                ></div>
              ))}
            </div>
            <div className="">
              <Button
                variant={viewInfo.variant as "ghost" | "primary"}
                radius={"full"}
                className="w-24"
                size={"sm"}
                onClick={viewInfo.onClick}
                rightIcon={viewInfo.icon ? viewInfo.icon : undefined}
              >
                {viewInfo.buttonText}
              </Button>
            </div>
          </div>
        </div>
        <p className="text-mid-grey text-sm font-semibold">
          Copyright 2025 ServiceDocks ©
        </p>
      </div>
    </div>
  );
}
