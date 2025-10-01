"use client";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  // const { data, isLoading, error } = useGetAllUsersGraphQL();
  return (
    <div className="min-h-screen flex flex-col gap-5 items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
      <Image
        src={"/garagehome.gif"}
        alt="building"
        width={500}
        height={500}
        className="object-cover rounded-lg shadow-lg border-none"
      />
      <Link href={"/auth/sign-up"}>
        <button className="bg-primary1 px-5 py-2 cursor-pointer rounded-xl text-white font-semibold">
          Sign up
        </button>
      </Link>
    </div>
  );
}
