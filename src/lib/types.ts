export type UserRole = "buyer" | "seller" | "admin";
export type AccountStatus = "active" | "blocked";
export type ProductStatus = "pending" | "approved" | "rejected" | "archived";

export interface UserProfile {
  _id: string;
  id?: string;
  name: string;
  email: string;
  image?: string | null;
  role: UserRole;
  status: AccountStatus;
  phone?: string;
  bio?: string;
  wishlist?: string[];
  sellerApplication?: {
    status: "none" | "pending" | "approved" | "rejected";
    storeName?: string;
    storeDescription?: string;
    portfolioUrl?: string;
    expertise?: string;
    appliedAt?: string;
    reviewedAt?: string;
    rejectionReason?: string;
  };
  sellerVerification?: {
    status: "none" | "pending" | "approved" | "rejected";
    businessName?: string;
    websiteUrl?: string;
    notes?: string;
    submittedAt?: string;
    reviewedAt?: string;
    rejectionReason?: string;
  };
  createdAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  isActive: boolean;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  previewImages: string[];
  price: number;
  discountPrice?: number | null;
  tags: string[];
  fileType: string;
  fileSize: string;
  fileName?: string;
  sellerId: string;
  sellerName: string;
  sellerImage?: string;
  status: ProductStatus;
  rejectionReason?: string;
  totalSales: number;
  averageRating: number;
  reviewCount: number;
  version?: string;
  updateNotes?: string;
  createdAt: string;
  updatedAt: string;
  sellerInfo?: {
    id: string;
    name: string;
    storeName: string;
    image?: string;
    bio?: string;
    isVerified?: boolean;
  } | null;
  hasPurchased?: boolean;
}

export interface Review {
  _id: string;
  productId: string;
  productName: string;
  buyerId: string;
  buyerName: string;
  buyerImage?: string;
  sellerId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  thumbnail: string;
  category: string;
  sellerId: string;
  sellerName: string;
  price: number;
  discountPrice?: number | null;
  unitPrice: number;
  quantity: number;
  grossAmount: number;
  commission: number;
  netEarnings: number;
  fileName: string;
  fileType: string;
  fileSize: string;
  latestVersion?: string;
  updateNotes?: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string | null;
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "failed" | "cancelled";
  orderStatus: "pending" | "completed" | "cancelled";
  transactionId?: string;
  createdAt: string;
}

export interface PaymentRecord {
  _id: string;
  orderId: string;
  orderNumber: string;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  gateway: "stripe";
  transactionId: string;
  stripeSessionId: string;
  amount: number;
  currency: string;
  status: "pending" | "paid" | "failed" | "cancelled";
  validationDetails?: Record<string, unknown>;
  validatedAt?: string;
  createdAt: string;
}

export interface CreatorSummary {
  _id: string;
  name: string;
  image?: string;
  bio?: string;
  storeName?: string;
  isVerified?: boolean;
  productCount: number;
  totalSales: number;
  averageRating: number;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
