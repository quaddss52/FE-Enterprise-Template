import * as yup from "yup";

export const signUpSchema = yup.object().shape({
  email: yup.string().email().required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "At least 8 characters")
    .max(32, "At most 32 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s])\S{8,32}$/,
      "8–32 chars with uppercase, lowercase, number, symbol, and no spaces"
    ),
});
