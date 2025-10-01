"use client";
import { Button } from "@/components/atoms/button";
import { Input } from "@/components/atoms/input";
import GoogleIcon from "@/components/icons/googleIcon";
import { RegisterUserDto } from "@/models/rest/auth.model";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signUpSchema } from "@/models/schema/auth";
import { useRouter } from "next/navigation";

export default function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterUserDto>({
    resolver: yupResolver(signUpSchema),
    mode: "onChange",
  });
  const router = useRouter();
  const onSubmit = (data: RegisterUserDto) => {
    router.push("/auth/steps");
  };
  return (
    <div className="flex flex-col items-center h-full w-full ">
      <div className="flex flex-col justify-between h-full py-5 w-[80%]">
        <div className="flex h-[90%] justify-center flex-col gap-5">
          <p className="text-lg lg:text-xl font-bold">ServiceDocks</p>
          <p className="text-sm text-mid-grey">
            Create an account here with us
          </p>
          <form
            action=""
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-center  gap-5"
          >
            <div className="flex flex-col w-full gap-1">
              <label
                htmlFor="email"
                aria-label="email input"
                className="text-dark-grey font-semibold text-sm"
              >
                Email Address
              </label>
              <Input
                id="email"
                {...register("email")}
                placeholder="provide your email address here"
                radius={"full"}
              />
              {errors?.email?.message ? (
                <p className="text-xs text-red-600">{errors?.email?.message}</p>
              ) : null}
            </div>
            <div className="flex flex-col w-full gap-1">
              <label
                htmlFor="email"
                aria-label="email input"
                className="text-dark-grey font-semibold text-sm"
              >
                Password
              </label>
              <Input
                id="password"
                {...register("password")}
                placeholder="**********"
                radius={"full"}
              />
              {errors?.password?.message ? (
                <p className="text-xs text-red-600">
                  {errors?.password?.message}
                </p>
              ) : null}
            </div>
            <Button type="submit" fullWidth radius={"full"}>
              Sign Up
            </Button>
            <p className="text-mid-grey uppercase">or</p>
            <Button
              leftIcon={<GoogleIcon />}
              variant={"outline"}
              type="button"
              fullWidth
              radius={"full"}
            >
              Sign Up with Google
            </Button>
            <p className="text-sm text-mid-grey">
              By signing in you agree to our Privacy Policy and Terms of Service
            </p>
          </form>
        </div>
        <p className="text-mid-grey text-sm font-semibold">
          Copyright 2025 ServiceDocks ©
        </p>
      </div>
    </div>
  );
}
