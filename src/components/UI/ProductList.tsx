import React from "react";
import ProductCart from "./ProductCart";
import type { Product } from "../../types";

interface ProductListProps {
  data: Product[];
}

const ProductList: React.FC<ProductListProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="row">
        <div className="col-12">
          <h1>No Products Found</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="row">
      {data.map((item) => (
        <div
          key={item.id}
          className="col-11 col-sm-6 col-md-4 col-lg-3"
        >
          <ProductCart item={item} />
        </div>
      ))}
    </div>
  );
};

export default ProductList;
