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

// also can have each type of product here and run test for array of product with forEach
// but not prio for essential run
export const MACBOOK_AIR: Product = {
    name: 'MacBook air',
    category: ProductCategory.laptops,
    price: 700,
};

export const MACBOOK_PRO: Product = {
    name: 'MacBook Pro',
    category: ProductCategory.laptops,
    price: 1100,
};
