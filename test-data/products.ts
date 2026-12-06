export type Product = {
    name: string;
    category: ProductCategory;
    price: number;
};

export enum ProductCategory {
    phones = 'Phones',
    laptops = 'Laptops',
    monitors = 'Monitors',
}

export const MACBOOK_AIR: Product = {
    name: 'MacBook air',
    category: ProductCategory.laptops,
    price: 700,
};
