import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { Formik, Form, Field } from "formik";
import { TextField as FMUITextField } from "formik-mui";
import * as Yup from "yup";
import Button from "@mui/material/Button";

const Schema = Yup.object().shape({
  name: Yup.string().required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  mobile: Yup.string().matches(/^\d+$/, "Numbers only").required("Required"),
});

function EmployeeForm() {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Employee Form
      </Typography>

      <Formik
        initialValues={{ name: "", email: "", mobile: "" }}
        validationSchema={Schema}
        onSubmit={(values) => {
          alert(JSON.stringify(values, null, 2));
        }}
      >
        {({ values, handleSubmit }) => (
          <Form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {/* Using basic formik Fields (no formik-mui import to keep the example small) */}
              <Field
                component={FMUITextField}
                name="name"
                label="Name"
                fullWidth
              />
              <Field
                component={FMUITextField}
                name="email"
                label="Email"
                fullWidth
              />
              <Field
                component={FMUITextField}
                name="mobile"
                label="Mobile"
                fullWidth
              />
              <Button type="submit" variant="contained">
                Submit
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </Paper>
  );
}

export default EmployeeForm;
