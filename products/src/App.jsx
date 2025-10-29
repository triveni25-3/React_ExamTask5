import React from "react";
import ProductCard from "./ProductCard";

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
      <ProductCard
        name="Wireless Headphones"
        price="1499"
        description="High-quality wireless headphones with deep bass and long battery life."
      />
      <ProductCard
        name="Wireless bluetooth"
        price="1688"
        description="High-quality wireless bluetooth with deep bass and long battery life."
      />
    </div>
  );
}

export default App;
