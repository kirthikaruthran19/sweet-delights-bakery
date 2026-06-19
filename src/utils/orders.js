export const saveOrder = (order) => {
    const orders =
        JSON.parse(
            localStorage.getItem("orders")
        ) || [];

    orders.push(order);

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );
};

export const getOrders = () => {
    return (
        JSON.parse(
            localStorage.getItem("orders")
        ) || []
    );
};

export const updateOrderStatus = (
    orderId,
    status
) => {
    const orders = getOrders();

    const updated = orders.map((order) =>
        order.orderId === orderId
            ? { ...order, status }
            : order
    );

    localStorage.setItem(
        "orders",
        JSON.stringify(updated)
    );
};