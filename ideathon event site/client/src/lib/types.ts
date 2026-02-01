// Frontend-only type definitions (no backend dependencies)

export interface User {
  id: string;
  username?: string | null;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  profileImageUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Track {
  id: number;
  title: string;
  description: string | null;
  imageUrl: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}
