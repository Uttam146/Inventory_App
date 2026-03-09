import { useState } from "react";

export default function EditOrderModal({ order, onUpdate, onClose }) {

  const [updatedOrder, setUpdatedOrder] = useState(order);

  const handleChange = (e) => {

    setUpdatedOrder({
      ...updatedOrder,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {

    updatedOrder.totalAmount =
      updatedOrder.quantity * updatedOrder.price;

    onUpdate(updatedOrder);
  };

  return (
    <div className="modal">

      <h2>Edit Order</h2>

      <input
        name="customerName"
        value={updatedOrder.customerName}
        onChange={handleChange}
      />

      <input
        name="customerAddress"
        value={updatedOrder.customerAddress}
        onChange={handleChange}
      />

      <input
        name="productName"
        value={updatedOrder.productName}
        onChange={handleChange}
      />

      <input
        name="quantity"
        value={updatedOrder.quantity}
        onChange={handleChange}
      />

      <input
        name="price"
        value={updatedOrder.price}
        onChange={handleChange}
      />

      <button onClick={handleSave}>Update</button>
      <button onClick={onClose}>Cancel</button>

    </div>
  );
}