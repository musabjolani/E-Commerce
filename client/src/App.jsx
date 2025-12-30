import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Registration from "./components/Registration";
import AdminForm from "./components/Admins/BasicAdminFrm";
import "./App.css";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { teal } from "@mui/material/colors";
import CssBaseline from "@mui/material/CssBaseline";
import BasicAdminFrm from "./components/Admins/BasicAdminFrm";
import Categories from "./components/Admins/Categories";
import Products from "./components/Admins/Products";
import NewProduct from "./components/Admins/NewProduct";

const darkTheme = createTheme({
  palette: {
    mode: "light",
    secondary: { main: teal[100], light: teal[50] },
  },
});

function App() {
  return (
    <>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <Routes>
          <Route path="/registration" element={<Registration />} />
          <Route path="/admin" element={<BasicAdminFrm />}>
            <Route path="categories" element={<Categories />} />
            <Route path="products" element={<Products />} />
            <Route path="products/newproduct" element={<NewProduct />} />
            <Route path="customers" element={<div>Customers</div>} />
            <Route path="statistics" element={<div>Statistics</div>} />
          </Route>{" "}
        </Routes>
      </ThemeProvider>
    </>
  );
}

export default App;
