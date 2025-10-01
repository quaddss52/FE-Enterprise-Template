"use client";
import { Select } from "@/components/atoms/select";
import { useStore } from "@/store";
const staffCount = [
  {
    value: "2-10",
    label: "2-10",
  },
  {
    value: "10-50",
    label: "10-50",
  },
  {
    value: "50-100",
    label: "50-100",
  },
];
export default function BusinessStaffingInformation() {
  const { onboardingStepsFormData, setOnboardingStepsFormData } = useStore();
  return (
    <div className="flex flex-col gap-5">
      <p className="text-xl font-semibold">How do you operate your garage?</p>

      <div className="flex items-end gap-5">
        <div className="flex flex-col gap-1 w-[60%]">
          <Select
            label="How many staff do you have"
            placeholder="Choose shop type"
            value={onboardingStepsFormData?.staffSize}
            onValueChange={(v) => {
              setOnboardingStepsFormData({
                ...onboardingStepsFormData,
                staffSize: v as string,
              });
            }}
            options={staffCount}
            helperText="You can change this later in settings."
          />
        </div>
      </div>
    </div>
  );
}
