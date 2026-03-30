import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

interface FormValues {
  name: string;
  email: string;
  password: string;
}

const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, "Мінімум 2 символи")
    .required("Обов'язкове поле"),

  email: Yup.string()
    .email("Невірний email")
    .required("Обов'язкове поле"),

  password: Yup.string()
    .min(6, "Мінімум 6 символів")
    .required("Обов'язкове поле"),
});

const MyForm = () => {
  const initialValues: FormValues = {
    name: "",
    email: "",
    password: "",
  };

  const handleSubmit = (values: FormValues) => {
    console.log("Form data:", values);

    alert("Форма відправлена!");
  };

  return (
    <div className="container">
      <h2 className="title">Registration</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form>
          <label>Ім'я</label>
          <Field type="text" name="name" />
          <ErrorMessage name="name" component="div" className="error" />

          <label>Email</label>
          <Field type="email" name="email" />
          <ErrorMessage name="email" component="div" className="error" />

          <label>Пароль</label>
          <Field type="password" name="password" />
          <ErrorMessage name="password" component="div" className="error" />

          <button type="submit">Submit</button>
        </Form>
      </Formik>
    </div>
  );
};

export default MyForm;