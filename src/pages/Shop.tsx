import { useState } from "react";
import products from "../assets/data/products";
import ProductList from "../components/UI/ProductList";
import type { Product } from "../types";

const Shop = () => {
  const [productsData, setProductsData] = useState<Product[]>(products);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e.target.value;

    const searchedProducts = products.filter((item) =>
      item.productName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setProductsData(searchedProducts);
  };
  const handleFilter = (e: React.ChangeEvent<HTMLInputElement>) => {
    const filteredValue = e.target.value;

    if (filteredValue === "") {
      setProductsData(products);
    } else {
      const filteredData = products.filter(
        (item) => item.category === filteredValue
      );
      setProductsData(filteredData);
    }
  };
  const options = [
    { value: "mobile", label: "Mobile" },
    { value: "chair", label: "Chair" },
    { value: "watch", label: "Watch" },
    { value: "wireless", label: "Wireless" },
    { value: "kitab", label: "kitab" },
  ];
  return (
    <div>
               <select onChange={handleFilter}>
          <option value={""}>Filter By Category</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      <input type="text" onChange={handleSearch} />
      <ProductList data={productsData} />
    </div>
  );
};

export default Shop;
