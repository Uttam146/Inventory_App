import { useState } from "react";

export default function OrderForm({ onSave }) {

  const [order, setOrder] = useState({
    customerName: "",
    customerAddress: "",
    productName: "",
    quantity: "",
    price: ""
  });

  const handleChange = (e) => {
    setOrder({
      ...order,
      [e.target.name]: e.target.value
    });
  };

  const handleNext = () => {
    onSave(order);
    setOrder({
      customerName: "",
      customerAddress: "",
      productName: "",
      quantity: "",
      price: ""
    });
  };

  const handleSave = () => {
    onSave(order);
  };

  return (
    <div>

      <input
        name="customerName"
        placeholder="Customer Name"
        value={order.customerName}
        onChange={handleChange}
      />

      <input
        name="customerAddress"
        placeholder="Address"
        value={order.customerAddress}
        onChange={handleChange}
      />

      <input
        name="productName"
        placeholder="Product"
        value={order.productName}
        onChange={handleChange}
      />

      <input
        name="quantity"
        placeholder="Qty"
        value={order.quantity}
        onChange={handleChange}
      />

      <input
        name="price"
        placeholder="Price"
        value={order.price}
        onChange={handleChange}
      />

      <button onClick={handleNext}>Next</button>
      <button onClick={handleSave}>Save</button>

    </div>
  );
}