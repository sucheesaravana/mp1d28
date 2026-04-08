import { Link } from "react-router-dom";

function ProductList() {
  const products = [
    { id: 1, name: "Handbag" },
    { id: 2, name: "Shoes" },
    { id: 3, name: "Watches" },
  ];

  return (
    <>
    <style>
        {`
          .container {
            text-align: center;
            margin-top: 50px;
          }

          .title {
            margin-bottom: 30px;
            color: #333;
          }

          .product-card {
            display: inline-block;
            padding: 15px 25px;
            margin: 10px;
            border-radius: 10px;
            background: #f5f5f5;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            transition: 0.3s;
          }

          .product-card:hover {
            transform: scale(1.05);
            background: #e0f7fa;
          }

          .link {
            text-decoration: none;
            font-size: 18px;
            color: #007bff;
            font-weight: bold;
          }
        `}
      </style>
     <div className="container">
        <h2 className="title">Product List</h2>

        {products.map((product) => (
          <div key={product.id} className="product-card">
            <Link className="link" to={`/products/${product.id}`}>
              {product.name}
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductList;

