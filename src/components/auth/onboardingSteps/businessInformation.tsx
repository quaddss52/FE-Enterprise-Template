import { ImageUploader } from "@/components/atoms/imageUploader";
import { Input } from "@/components/atoms/input";
import { shopType } from "@/models/shared/shop.model";
import { useStore } from "@/store";
import * as Radio from "@radix-ui/react-radio-group";
import clsx from "clsx";
const shopTypeOptions = [
  {
    description: "Because I need money to live my life?",
    label: "Single Location",
    value: 0,
  },
  {
    description: "Because I need money to live my life?",
    label: "Multiple Locations",
    value: 1,
  },
];

export default function BusinessInformationStep() {
  const { onboardingStepsFormData, setOnboardingStepsFormData } = useStore();

  const handleImageChange = (file: File) => {
    const url = URL.createObjectURL(file);

    setOnboardingStepsFormData({
      ...onboardingStepsFormData,
      businessLogo: file,
      businessLogoPreview: url,
    });
  };
  const handleImageRemove = () => {
    setOnboardingStepsFormData({
      ...onboardingStepsFormData,
      businessLogo: null,
      businessLogoPreview: "",
    });
  };
  return (
    <div className="flex flex-col gap-5">
      <p className="text-xl font-semibold">What is your business name?</p>

      <div className="flex items-end gap-5">
        <div className="flex flex-col gap-1 w-[60%]">
          <label
            aria-label="Business Name Input"
            className="text-sm font-semibold text-mid-grey"
            htmlFor="businessName"
          >
            Business Name
          </label>
          <Input
            value={onboardingStepsFormData?.businessName}
            onChange={(e) => {
              setOnboardingStepsFormData({
                ...onboardingStepsFormData,
                businessName: e.target.value,
              });
            }}
            radius={"full"}
            placeholder="type here"
          />
        </div>
        <ImageUploader
          text="Upload business Logo"
          onChange={handleImageChange}
          removeImage={handleImageRemove}
        />
      </div>
      <p className="text-xl font-semibold">
        Do you own one garage or multiple locations?
      </p>

      <div className="w-[60%]">
        <Radio.Root
          className="grid grid-cols-2 gap-4"
          value={String(onboardingStepsFormData.shopType)}
          onValueChange={(v) =>
            setOnboardingStepsFormData({
              ...onboardingStepsFormData,
              shopType: Number(v) as shopType,
            })
          }
        >
          {shopTypeOptions.map((option) => {
            const isActive =
              onboardingStepsFormData.shopType === (option.value as shopType);
            const id = `shop-${option.value}`;

            return (
              <label
                key={option.value}
                htmlFor={id}
                className={clsx(
                  "cursor-pointer rounded-xl border p-3 flex flex-col gap-2",
                  "border-[1.5px] bg-white",
                  isActive ? "border-primary1 " : "border-border"
                )}
              >
                {/* The actual radio control (unstyled by default) */}
                <Radio.Item
                  id={id}
                  value={String(option.value)}
                  className={clsx(
                    "mt-1 grid place-items-center",
                    "h-5 w-5 rounded-full border border-border",
                    "data-[state=checked]:border-primary1"
                  )}
                >
                  {/* The inner dot */}
                  <Radio.Indicator className="h-2.5 w-2.5 rounded-full bg-primary1" />
                </Radio.Item>

                <div>
                  <p className="text-sm font-semibold">{option.label}</p>
                  <p className="text-xs text-mid-grey">{option.description}</p>
                </div>
              </label>
            );
          })}
        </Radio.Root>
      </div>

      <div className="flex flex-col gap-1 w-[60%]">
        <label
          aria-label="Business Name Input"
          className="text-sm font-semibold text-mid-grey"
          htmlFor="businessName"
        >
          Business Address
        </label>
        <Input
          value={onboardingStepsFormData?.businessName}
          onChange={(e) => {
            setOnboardingStepsFormData({
              ...onboardingStepsFormData,
              address: e.target.value,
            });
          }}
          radius={"full"}
          placeholder="type your business location here"
        />
      </div>
    </div>
  );
}
