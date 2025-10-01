import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Service Docks Sign up",
  description: "Garage Management System",
};
export default function SignUpStepsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-neutral-bg h-screen w-full flex flex-row">
      <div className="w-full lg:w-[70%] scrollbar-none overflow-y-scroll h-full">
        {children}
      </div>
      <div className="h-full lg:w-[30%] lg:block hidden">
        <Image
          src={"/images/signupbanner.jpg"}
          alt="signupimage"
          width={500}
          height={800}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
