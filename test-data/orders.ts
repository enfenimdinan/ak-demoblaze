export type OrderDetails = {
    name: string;
    country: string;
    city: string;
    card: string;
    month: string;
    year: string;
};

export const validOrderDetails: OrderDetails = {
    name: 'Rich Richmond',
    country: 'US',
    city: 'Boston',
    card: '3455 0697 0577 920',
    month: '12',
    year: '2028',
};
