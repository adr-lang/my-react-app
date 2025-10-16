import React from "react";
import ReactDOM from "react-dom/client";
import Dashboard from "./Dashboard";
import ProductCard from "./ProductCard";
import JobForm from "./JobForm";

const student = "Rahul Sharma";
const courses = [
  { name: "React Fundamentals", progress: 85 },
  { name: "Node.js Basics", progress: 60 },
];

const product = { name: "Laptop", price: 50000, discount: 10 };

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <h1>📊 Dashboard Example</h1>
    <Dashboard student={student} courses={courses} />

    <hr />

    <h1>🛒 Product Card Example</h1>
    <ProductCard name={product.name} price={product.price} discount={product.discount} />

    <hr />

    <h1>📝 Job Application Form Example</h1>
    <JobForm />
  </React.StrictMode>
);
