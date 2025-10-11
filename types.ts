export interface LatLng {
  lat: number;
  lng: number;
}

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export interface Document {
  fileName: string;
  status: 'pending' | 'verified' | 'rejected';
  remark?: string;
}

export interface PurchaseRequest {
  buyerName: string;
  buyerContact: string;
  offerValue: number;
  identityProof: Document;
  addressProof: Document;
  panCard: Document;
}

export interface Property {
  id: string;
  ownerName: string;
  ownerContact: string;
  marketValue: number; // in INR
  surveyNumber: string;
  description: string;
  area: LatLng[];
  isForSale: boolean;
  saleDeed: Document;
  taxReceipt: Document;
  encumbranceCertificate: Document;
  verificationStatus: VerificationStatus;
  rejectionReason?: string;
  transactionStatus?: 'available' | 'purchase_pending' | 'sold';
  purchaseRequest?: PurchaseRequest;
}
