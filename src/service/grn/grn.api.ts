import http from "../api/http";
import { Grn, UpdateGrnStatusPayload } from "./grn.types";

// 📦 Get all GRNs
export const getGrnList = async (): Promise<Grn[]> => {
  const { data } = await http.get("/grn");
  return data;
};

// 📦 Get GRN by ID
export const getGrnById = async (grnId: string): Promise<Grn> => {
  const { data } = await http.get(`/grn/${grnId}`);
  return data;
};

// 🔄 Update GRN Status
export const updateGrnStatus = async (
  payload: UpdateGrnStatusPayload
): Promise<Grn> => {
  const { grnId, ...body } = payload;
  const { data } = await http.patch(`/grn/${grnId}/status`, body);
  return data;
};
