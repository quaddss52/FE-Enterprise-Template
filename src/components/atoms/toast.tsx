import { ToastProps } from "@/models/shared/utils.models";

export default function Toast({
  type,
  description,
  onClick,
  title,
}: ToastProps) {
  return (
    <div className="z-[999999999] flex items-center gap-4 relative h-[100px] w-[485px] rounded-[10px] bg-white px-5 py-2.5 shadow-[0_4px_6px_0_#00000026]">
      {/* {type === "success" ? (
        <IoIosCheckmarkCircle className="text-2xl text-success" />
      ) : (
        <MdError className="text-2xl text-error" />
      )} */}
      <div className="flex flex-col gap-1">
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-[#667085]">{description}</p>
      </div>
      <button
        className="rounded-full absolute top-5 right-5 bg-[#2E2E270D] p-2"
        onClick={onClick}
      >
        {/* <RiCloseLargeFill size={12} color="#0000005E" /> */}
      </button>
    </div>
  );
}
