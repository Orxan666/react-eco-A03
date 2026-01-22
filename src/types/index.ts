// Product Review Type
export interface Review {
    rating: number;
    text: string;
}

// Product Type
export interface Product {
    id: string;
    productName: string;
    imgUrl: string;
    category: string;
    price: number;
    shortDesc: string;
    description: string;
    reviews: Review[];
    avgRating: number;
}

// Service Type
export interface Service {
    icon: string;
    title: string;
    subtitle: string;
    bg: string;
}

// Cart Item Type
export interface CartItem extends Product {
    quantity: number;
    totalPrice: number;
}
