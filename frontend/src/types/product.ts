export interface Product {
    id: string;
    name: string;
    sku: string;
    category: string;
    price: number;
    quantity: number;
    minimumStock: number;
    status: "In Stock" | "Out of Stock" | "Low Stock";
}
