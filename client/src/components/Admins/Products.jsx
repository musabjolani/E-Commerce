import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { getAll } from "../../../utils/dbUtils";
import { grey } from "@mui/material/colors";
import Product from "./Product";

const Products = () => {
  const [products, setProducts] = useState([]);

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

  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <>
      <Box sx={{ ml: 4, mt: 4 }}>
        <Typography variant="h3" gutterBottom>
          Products Management
        </Typography>
        {products.map((product) => (
          <Box
            key={product._id}
            sx={{ width: "60%", border: "2px solid #676262ff", p: 2, mb: 2 }}
          >
            <Box
              sx={{
                mb: 2,
                borderRadius: "19px",
                backgroundColor: grey[200],
                padding: "10px",
              }}
            >
              <Product product={product} />
            </Box>
          </Box>
        ))}
      </Box>
    </>
  );
};

export default Products;
