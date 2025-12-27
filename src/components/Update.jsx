import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { updateUser } from "../features/userDetailsSlice";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function Update() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { users } = useSelector((state) => state.app);
  const currentUser = users.find((ele) => ele.id === id);

  // Validation schema with Yup
  const validationSchema = Yup.object({
    name: Yup.string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name must be less than 50 characters")
      .required("Name is required")
      .test("no-only-spaces", "Name cannot be only spaces", (value) => {
        return value && value.trim().length > 0;
      }),
    email: Yup.string()
      .trim()
      .email("Invalid email address")
      .required("Email is required"),
    age: Yup.number()
      .typeError("Age must be a number")
      .positive("Age must be positive")
      .integer("Age must be an integer")
      .min(1, "Age must be at least 1")
      .max(150, "Age must be less than 150")
      .required("Age is required"),
    gender: Yup.string()
      .oneOf(["male", "female"], "Please select a gender")
      .required("Gender is required"),
  });

  const initialValues = {
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    age: currentUser?.age || "",
    gender: currentUser?.gender || "",
  };

  const handleSubmit = (values, { setSubmitting }) => {
    // Trim values before submitting
    const trimmedValues = {
      ...values,
      id: id,
      name: values.name.trim(),
      email: values.email.trim(),
    };

    dispatch(updateUser(trimmedValues));
    setSubmitting(false);
    navigate("/");
  };

  if (!currentUser) {
    return <div className="text-center mt-5">User not found</div>;
  }

  return (
    <div className="">
      <h2 className="my-2">Edit the data</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true}
      >
        {({ isSubmitting, touched, errors }) => (
          <Form
            style={{ backgroundColor: "lightblue", textAlign: "center" }}
            className="w-50 mx-auto my-5 p-3 rounded"
          >
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <Field
                name="name"
                type="text"
                className={`form-control ${
                  touched.name && errors.name ? "is-invalid" : ""
                }`}
              />
              <ErrorMessage
                name="name"
                component="div"
                className="invalid-feedback"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <Field
                name="email"
                type="email"
                className={`form-control ${
                  touched.email && errors.email ? "is-invalid" : ""
                }`}
              />
              <ErrorMessage
                name="email"
                component="div"
                className="invalid-feedback"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="age" className="form-label">
                Age
              </label>
              <Field
                name="age"
                type="number"
                className={`form-control ${
                  touched.age && errors.age ? "is-invalid" : ""
                }`}
              />
              <ErrorMessage
                name="age"
                component="div"
                className="invalid-feedback"
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Gender</label>
              <div className="form-check">
                <Field
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="maleRadio"
                  value="male"
                />
                <label className="form-check-label" htmlFor="maleRadio">
                  Male
                </label>
              </div>
              <div className="form-check">
                <Field
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="femaleRadio"
                  value="female"
                />
                <label className="form-check-label" htmlFor="femaleRadio">
                  Female
                </label>
              </div>
              <ErrorMessage
                name="gender"
                component="div"
                className="text-danger mt-1"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              Update
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
