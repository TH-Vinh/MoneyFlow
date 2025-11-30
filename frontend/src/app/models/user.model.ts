export interface User {
  userId: string;
  email: string;
}

export interface UserProfile {
  userId: string;
  fullName?: string;
  phone?: string;
  address?: string;
  avatar?: string;
  currency: string;
  language: string;
  budgetLimit: number;
  notifications: {
    email: boolean;
    push: boolean;
  };
}

