export interface IUser {
  userId: number;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  birthday: string;
  provider: "credentials" | "google";
  address: string;
  status: boolean;
  type: "agent" | "visitor";
  brandId: number;
  avatar: string | null;
  deliveryAddress: string;
  recipientName: string;
  companyName: string;
  taxCode: string;
  companyPhone: string;
  companyEmail: string;
  companyAddress: string;
}
