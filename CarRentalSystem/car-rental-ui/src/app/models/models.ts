export interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

export interface AuthResponse {
    token: string;
    role: string;
    name: string;
}

export interface Car {
    id: number;
    make: string;
    model: string;
    year: number;
    pricePerDay: number;
    isAvailable: boolean;
    status?: string; // Pending, Approved, Rejected
    ownerId?: number;
}

export interface Booking {
    id: number;
    startDate: string;
    endDate: string;
    totalPrice: number;
    status: string;
    car: {
        id: number;
        make: string;
        model: string;
    };
    user: {
        id: number;
        name: string;
        email: string;
    };
}
