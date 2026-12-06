export type OrderDetails = {
    name: string;
    country: string;
    city: string;
    card: string;
    month: string;
    year: string;
};

export const validOrder: OrderDetails = {
    name: 'Rich Richmond',
    country: 'US',
    city: 'Boston',
    card: '4111111111111111',
    month: '12',
    year: '2028',
};
