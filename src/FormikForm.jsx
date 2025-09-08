import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid Email").required("Email is required"),
});

const FormikForm = () => {
  return (
    <Formik
      initialValues={{ name: "", email: "" }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        console.log("Formik submitted:", values);
      }}
    >
      {() => (
        <Form>
          <div>
            <label>Name:</label>
            <Field name="name" />
            <ErrorMessage
              name="name"
              component="div"
              style={{ color: "red" }}
            />
          </div>
          <div>
            <label>Email:</label>
            <Field name="email" />
            <ErrorMessage
              name="email"
              component="div"
              style={{ color: "red" }}
            />
          </div>
          <button type="submit">submit</button>
        </Form>
      )}
    </Formik>
  );
};

export default FormikForm;
