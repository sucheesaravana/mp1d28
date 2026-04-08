import { useNavigate } from "react-router-dom";

function CheckoutPage() {
  const navigate = useNavigate();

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
            background: #f8f9fa;
            box-shadow: 0 6px 15px rgba(0,0,0,0.2);
          }

          .title {
            margin-bottom: 20px;
          }

          .text {
            margin-bottom: 20px;
            font-size: 16px;
          }

          .btn {
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            background: #007bff;
            color: white;
            font-size: 16px;
            cursor: pointer;
          }

          .btn:hover {
            background: #0056b3;
          }
        `}
      </style>
      <div className="container">
        <div className="card">
          <h2 className="title">Checkout Page</h2>

          <p className="text">Proceed with your payment...</p>

          <button className="btn" onClick={() => navigate("/products")}>
            Back to Products
          </button>
        </div>
      </div>
    </>
  );
}

export default CheckoutPage;
