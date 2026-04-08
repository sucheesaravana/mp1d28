import { useParams, useNavigate } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const productNames = {
    1: "Handbag",
    2: "Shoes",
    3: "Watches",
  };

  return (
    <>
    <style>
        {`
          .container {
            text-align: center;
            margin-top: 60px;
          }

          .card {
            display: inline-block;
            padding: 30px;
            border-radius: 12px;
            background: #ffffff;
            box-shadow: 0 6px 15px rgba(0,0,0,0.2);
          }

          .title {
            margin-bottom: 20px;
          }

          .info {
            margin: 10px 0;
            font-size: 18px;
          }

          .btn {
            margin-top: 20px;
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            background: #28a745;
            color: white;
            font-size: 16px;
            cursor: pointer;
          }

          .btn:hover {
            background: #218838;
          }
        `}
      </style>

      <div className="container">
        <div className="card">
          <h2 className="title">Product Detail</h2>

          <p className="info">Product ID: {id}</p>
          <p className="info">Product Name: {productNames[id]}</p>

          <button className="btn" onClick={() => navigate("/checkout")}>
            Buy Now
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductDetail;
