export type GrnStatus = "pending" | "approved" | "rejected";

export interface Grn {
  id: string;
  grnNo: string;
  vendorName: string;
  date: string;
  status: GrnStatus;
}

export interface UpdateGrnStatusPayload {
  grnId: string;
  status: GrnStatus;
  remarks?: string;
}
