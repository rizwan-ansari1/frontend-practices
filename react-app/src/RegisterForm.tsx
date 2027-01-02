import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

interface Registervalues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

const initialValues: Registervalues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptedTerms: false,
};

const schema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, "Name needs at least 3 characters")
    .required("Name is required"),
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password needs at least 6 characters")
    .matches(/[0-9]/, "Add at least one number")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm your password"),
  acceptedTerms: Yup.boolean().oneOf([true], "You must accept the terms"),
});

export default function RegisterForm() {
  const [message, setMessage] = useState<string>("");

  const formik = useFormik<Registervalues>({
    initialValues,
    validationSchema: schema,
    onSubmit: async (values, { resetForm }) => {
      setMessage("");
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log(values);
      setMessage(`Account created for ${values.name}`);
      resetForm();
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate>
      <h1>Create account (for formik and yup task specially)</h1>
      <div>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.name && formik.errors.name && (
          <p>{formik.errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.email && formik.errors.email && (
          <p>{formik.errors.email}</p>
        )}
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && (
          <p>{formik.errors.password}</p>
        )}
      </div>

      <div>
        <label htmlFor="confirmPassword">Confirm password</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.confirmPassword && formik.errors.confirmPassword && (
          <p>{formik.errors.confirmPassword}</p>
        )}
      </div>

      <div>
        <label>
          <input
            name="acceptedTerms"
            type="checkbox"
            checked={formik.values.acceptedTerms}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          I accept the terms
        </label>
        {formik.touched.acceptedTerms && formik.errors.acceptedTerms && (
          <p>{formik.errors.acceptedTerms}</p>
        )}
      </div>
      <button type="submit" disabled={formik.isSubmitting}>
        {formik.isSubmitting ? "Creating..." : "Create account"}
      </button>
      <button type="button" onClick={() => formik.resetForm()}>
        Reset
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}
