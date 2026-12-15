const allTabs = [
    {
        orders : [
            { id: "all", label: "All Orders" },
            { id: "completed", label: "Completed" },
            { id: "pending", label: "Pending" },
            { id: "in-progress", label: "In Progress"},
            { id: "delivered", label: "Delivered"},
            { id: "cancelled", label: "Cancelled"}
        ]
    },
    {
        products : [
            { id: "all", label: "All Products" },
            { id: "sunglasses", label: "Sunglasses" },
            { id: "frames", label: "Frames" },
            { id: "accessories", label: "Accessories"}
        ]
    },
    {
        billing : [
            { id: "quick-billing", label: "Quick Billing" },
            { id: "product-billing", label: "Product Billing" },
            { id: "optical-order", label: "Optical Order" },
        ]
    }
];
export default allTabs