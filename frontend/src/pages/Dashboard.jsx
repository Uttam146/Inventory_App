import { useState } from "react";
import OrderForm from "../components/OrderForm";
import OrderTable from "../components/OrderTable";
import EditOrderModal from "../components/EditOrderModal";

export default function Dashboard() {

  const [orders, setOrders] = useState([]);
  const [editingOrder, setEditingOrder] = useState(null);

  const addOrder = (order) => {

    order.totalAmount = order.quantity * order.price;

    setOrders([...orders, order]);
  };

  const updateOrder = (updatedOrder) => {

    const updated = orders.map((o, index) =>
      index === editingOrder.index ? updatedOrder : o
    );

    setOrders(updated);
    setEditingOrder(null);
  };

  return (
    <div className="container">

      <h1>Inventory Management</h1>

      <OrderForm onSave={addOrder} />

      <OrderTable
        orders={orders}
        onEdit={(order, index) =>
          setEditingOrder({ ...order, index })
        }
      />

      {editingOrder && (
        <EditOrderModal
          order={editingOrder}
          onUpdate={updateOrder}
          onClose={() => setEditingOrder(null)}
        />
      )}

    </div>
  );
}