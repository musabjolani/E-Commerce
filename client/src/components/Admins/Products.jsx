import {
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Button,
} from "@mui/material";
import useForm from "../../hooks/useForm";
import BlankPic from "../../assets/Blank-Picture.png";
import GridView from "../GridView";
import { useEffect, useState } from "react";
import { addData, getAll, updateData } from "../../../utils/dbUtils";

const Products = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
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
    resetForm,
  } = useForm(initialValues, "productsSchema");

  const getAllProducts = async () => {
    try {
      const response = await getAll("api/products");
      setProducts(response?.data ?? response ?? []);
      console.log("Products loaded:", response);
      // You can set products to state if needed
    } catch (err) {
      console.error("Failed to load products:", err);
    }
  };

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
    getAllProducts();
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
      const result = await updateData("api/products", values);
      console.log("Save product result:", result);
      // on success reset form (optional)
      resetForm();
    } catch (err) {
      console.error("Failed to save product:", err);
    }
  };

  return (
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
              <FormControl fullWidth>
                <Select
                  size="small"
                  sx={{ mb: 3 }}
                  name="category"
                  value={values.category || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  renderValue={(selected) =>
                    selected === "" ? "Select a category" : selected
                  }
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
                    <MenuItem key={category._id} value={category.name}>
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

          <Box sx={{ width: "60%", mt: 7 }}>
            <GridView data={data} links={links} />
          </Box>
        </Box>
      </Box>

      <Button variant="contained" onClick={handleSaveProduct} sx={{ mt: 3 }}>
        Save
      </Button>
    </Box>
  );
};

export default Products;
