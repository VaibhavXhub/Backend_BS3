import { useState } from "react";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  image: string;
}

interface productProps {
    onPayment : (productId :string) =>Promise<void>
}

const Products = ({onPayment}:productProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const fetchProducts = async () => {
    const productsReq = await fetch("http://localhost:3000/api/v1/products");
    const productsData = await productsReq.json();
    if (productsData) setProducts(productsData.data);
    console.log(productsData);
  };
  return (
    <>
      <div>
        <button
          style={{
            position: "absolute",
            top: "3px",
            right: "0px",
            backgroundColor: "blue",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "10px",
            fontWeight: "600",
          }}
          onClick={fetchProducts}
        >
          Request Products
        </button>
      </div>
      <div
        className="productsContainer"
        style={{
          position: "absolute",
          top: "50px",
          right: "80px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          border: "1px solid #d4d4d4",
          borderRadius: "12px",
          backgroundColor: "#f8f9fa",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
          gap: "12px",
          width: "240px",
          height: "calc(100vh - 50px)",
          overflowY: "auto",
          padding: "10px",
          boxSizing: "border-box",
        }}
      >
        {products.map((product) => (
          <div
            key={product._id}
            style={{
              flexShrink: 0,
              width: "200px",
              padding: "12px",
              border: "1px solid #e0e0e0",
              borderRadius: "12px",
              backgroundColor: "#ffffff",
              color: "#171717",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "130px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />

            <h3 style={{ fontSize: "16px", margin: "10px 0" }}>
              {product.name}
            </h3>

            <p style={{ fontSize: "12px", color: "#737373" }}>
              {product.description}
            </p>

            <h3 style={{ fontSize: "18px", marginTop: "12px" }}>
              {product.currency} {product.price}
            </h3>
            <button onClick={()=>{
                onPayment(product._id)
            }} >Buy Now </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Products;
