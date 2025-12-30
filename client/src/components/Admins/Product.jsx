import {
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Button,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useForm from "../../hooks/useForm";
import BlankPic from "../../assets/Blank-Picture.png";
import GridView from "../GridView";
import { useEffect, useState } from "react";
import { getAll, updateData } from "../../../utils/dbUtils";

const Product = (param) => {
  const [categories, setCategories] = useState([]);
  const { product } = param;
  const theme = useTheme();

  const initialValues = {
    title: "",
    description: "",
    price: "",
    category: "",
    imageUrl: "",
    users: [],
  };

  const data = [
    { name: "David", qty: 2, date: "8/8/2025" },
    { name: "Ameer", qty: 5, date: "8/10/2025" },
  ];
  const links = [
    { col: "title", to: "/products/title/" },
    { col: "firstName", to: "/products/category/" },
  ];

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    submitAttempted,
    setSubmitAttempted,
    resetForm,
    setValues,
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
  const getProductById = async () => {
    try {
      setValues({
        ...product,
        category: product.category?._id || product.category || "",
      });

      // You can set product to state if needed
    } catch (err) {
      console.error("Failed to load product:", err);
    }
  };

  useEffect(() => {
    getAllCategories();
    getProductById();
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

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      setSubmitAttempted(true);
      if (Object.keys(errors).length > 0 || values.category === "-1") {
        console.log("errors:", errors);

        //setErrorAlert("Please fix validation errors before submitting.");
        return;
      }
      const result = await updateData("api/products", product._id, values);
      console.log("Save product result:", result);
    } catch (err) {
      console.error("Failed to save product:", err);
    }
  };

  return (
    <Box>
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
              <FormControl fullWidth>
                <Select
                  size="small"
                  sx={{ mb: 3 }}
                  name="category"
                  value={values.category || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  renderValue={(selected) => {
                    if (!selected) return "Select a category";
                    const cat = categories.find((c) => c._id === selected);
                    return cat ? cat.name : selected;
                  }}
                  {...(errors.category &&
                    (touched.category || submitAttempted) && {
                      error: true,
                      helperText: errors.category,
                    })}
                >
                  <MenuItem value="" disabled>
                    Select a category
                  </MenuItem>
                  {categories.map((category) => (
                    <MenuItem key={category._id} value={category._id}>
                      {category.name}
                    </MenuItem>
                  ))}{" "}
                </Select>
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
                  sx={{
                    width: 160,
                    height: 40,
                    backgroundColor: theme.palette.secondary.main,
                    color: "black",
                  }}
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

          <Box sx={{ width: "60%", mt: 7 }}>
            <GridView data={data} links={links} />
          </Box>
        </Box>
      </Box>

      <Button
        variant="contained"
        onClick={handleSaveProduct}
        sx={{
          mt: 3,
          backgroundColor: theme.palette.secondary.main,
          color: "black",
        }}
      >
        Save
      </Button>
    </Box>
  );
};

export default Product;
