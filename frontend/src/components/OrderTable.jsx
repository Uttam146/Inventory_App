export default function OrderTable({ orders, onEdit }) {

  return (
    <table>

      <thead>
        <tr>
          <th>Customer</th>
          <th>Product</th>
          <th>Qty</th>
          <th>Price</th>
          <th>Total</th>
          <th>Edit</th>
        </tr>
      </thead>

      <tbody>

        {orders.map((order, index) => (

          <tr key={index}>
            <td>{order.customerName}</td>
            <td>{order.productName}</td>
            <td>{order.quantity}</td>
            <td>{order.price}</td>
            <td>{order.totalAmount}</td>

            <td>
              <button onClick={() => onEdit(order, index)}>
                Edit
              </button>
            </td>
          </tr>

        ))}

      </tbody>

    </table>
  );
}