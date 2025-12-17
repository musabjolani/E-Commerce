import {
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Button,
  Alert,
  FormHelperText,
} from "@mui/material";
import useForm from "../../hooks/useForm";
import BlankPic from "../../assets/Blank-Picture.png";
import { useEffect, useState } from "react";
import { addData, getAll } from "../../../utils/dbUtils";

const NewProduct = () => {
  const [categories, setCategories] = useState([]);
  const [errorAlert, setErrorAlert] = useState("");

  const initialValues = {
    title: "",
    description: "",
    price: "",
    category: "-1",
    imageUrl: "",
    users: [],
  };

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    submitAttempted,
    setSubmitAttempted,
    resetForm,
  } = useForm(initialValues, "productsSchema");

  const getAllCategories = async () => {
    try {
      const response = await getAll("api/categories");
      // getAll may return either { data: [...] } or the array directly depending on implementation
      setCategories(response?.data ?? response ?? []);
    } catch (err) {
      console.error("Failed to load categories:", err);
      setCategories([]);
    }
  };

  useEffect(() => {
    getAllCategories();
  }, []);

  // Use handleChange via synthetic event so useForm stays single source of truth
  const handleFileSelect = (event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const syntheticEvent = {
        target: { name: "imageUrl", value: reader.result },
      };
      handleChange(syntheticEvent);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitAttempted(true);
      if (Object.keys(errors).length > 0 || values.category === "-1") {
        setErrorAlert("Please fix validation errors before submitting.");
        return;
      }
      const result = await addData("api/products", values);
      console.log("Save product result:", result);
      // on success reset form (optional)
      resetForm();
      setErrorAlert("");
    } catch (err) {
      setErrorAlert("Failed to add product");
      console.error("Failed to save product:", err);
    }
  };

  return (
    <form>
      <Box>
        <Typography variant="h3" gutterBottom>
          Products Management
        </Typography>

        <Box sx={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
          <Box sx={{ width: "40%" }}>
            <Typography variant="h6">Title</Typography>
            <TextField
              sx={{ mb: 3, width: "90%" }}
              variant="outlined"
              size="small"
              name="title"
              value={values.title}
              onChange={handleChange}
              onBlur={handleBlur}
              {...(errors.title &&
                (touched.title || submitAttempted) && {
                  error: true,
                  helperText: errors.title,
                })}
            />

            <Box sx={{ display: "flex", gap: 2, width: "90%", mt: 9 }}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6">Category</Typography>
                <FormControl
                  fullWidth
                  error={
                    (values.category === "-1" && submitAttempted) ||
                    (errors.category && (touched.category || submitAttempted))
                  }
                >
                  <Select
                    size="small"
                    sx={{ mb: 3 }}
                    name="category"
                    value={values.category || "-1"}
                    onChange={handleChange}
                    onBlur={handleBlur}

                    //  helperText="ee"
                    // {
                    //   errors.category && (touched.category || submitAttempted)
                    //     ? errors.category
                    //     : values.category === "-1" && submitAttempted
                    //     ? "Please select a category"
                    //     : ""
                    // }

                    // {...(errors.category &&
                    //   (touched.category || submitAttempted) && {
                    //     error: true,
                    //     helperText: errors.category,
                    //   })}
                  >
                    <MenuItem value="-1" disabled>
                      Select a category
                    </MenuItem>
                    {categories.map((category) => (
                      <MenuItem key={category._id} value={category._id}>
                        {category.name}
                      </MenuItem>
                    ))}{" "}
                  </Select>
                  <FormHelperText>
                    {errors.category && (touched.category || submitAttempted)
                      ? errors.category
                      : values.category === "-1" && submitAttempted
                      ? "Please select a category"
                      : ""}
                  </FormHelperText>
                </FormControl>
              </Box>

              <Box sx={{ width: 160 }}>
                <Typography variant="h6">Price</Typography>
                <TextField
                  variant="outlined"
                  size="small"
                  sx={{ mb: 3, width: "100%" }}
                  type="number"
                  name="price"
                  value={values.price}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  {...(errors.price &&
                    (touched.price || submitAttempted) && {
                      error: true,
                      helperText: errors.price,
                    })}
                />
              </Box>
            </Box>

            <Typography variant="h6">Description</Typography>
            <TextField
              variant="outlined"
              multiline
              rows={7}
              size="small"
              sx={{ mb: 3, width: "90%" }}
              name="description"
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              {...(errors.description &&
                (touched.description || submitAttempted) && {
                  error: true,
                  helperText: errors.description,
                })}
            />
          </Box>

          <Box sx={{ width: "50%", mt: 2 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                flexDirection: "column",
              }}
            >
              <img
                src={values.imageUrl || BlankPic}
                alt="Product"
                style={{
                  width: 150,
                  height: 150,
                  objectFit: "cover",
                  borderRadius: 4,
                }}
              />

              <Box
                sx={{
                  display: "flex",
                }}
              >
                <Box>
                  <Typography variant="h6">Image URL</Typography>
                  <TextField
                    variant="outlined"
                    size="small"
                    sx={{ width: "100%" }}
                    name="imageUrl"
                    value={values.imageUrl}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    {...(errors.imageUrl &&
                      (touched.imageUrl || submitAttempted) && {
                        error: true,
                        helperText: errors.imageUrl,
                      })}
                  />
                </Box>

                <Box sx={{ mt: 4, ml: 2 }}>
                  <Button
                    variant="contained"
                    component="label"
                    sx={{ width: 160, height: 40 }}
                  >
                    Choose Image
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={handleFileSelect}
                    />
                  </Button>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        {errorAlert != "" && <Alert severity="error">{errorAlert}</Alert>}
        <Button variant="contained" onClick={handleSubmit} sx={{ mt: 3 }}>
          add Product
        </Button>
      </Box>
    </form>
  );
};

export default NewProduct;
