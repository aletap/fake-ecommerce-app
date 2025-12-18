async function loadOrders() {
  const res = await fetch('/api/orders');

  if (!res.ok) {
    window.location.href = 'login.html';
    return;
  }

  const orders = await res.json();
  const container = document.getElementById('orders');
  container.innerHTML = '';

  if (orders.length === 0) {
    container.innerHTML =
      '<p style="text-align:center;">No orders found.</p>';
    return;
  }

  orders.forEach(order => {
    const div = document.createElement('div');
    div.className = 'product';
    div.setAttribute('data-testid', 'order-item');

    div.innerHTML = `
      <h3>Order ID: ${order.id}</h3>
      <p>Total: $${order.total.toFixed(2)}</p>
      <p>Items: ${order.items.length}</p>
      <p>Date: ${new Date(order.date).toLocaleString()}</p>
    `;

    container.appendChild(div);
  });
}

loadOrders();
