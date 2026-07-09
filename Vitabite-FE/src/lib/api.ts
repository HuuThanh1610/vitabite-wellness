import { MealItem, ScanResult } from "../types";
import { postJson } from "./http";

export interface ScanRequest {
  image?: string;
  textDescription?: string;
}

export interface ExpertChatRequest {
  expertId: string;
  expertName: string;
  specialty: string;
  bio: string;
  messageHistory: Array<{ sender: "user" | "expert"; text: string }>;
  message: string;
}

export interface ExpertChatResponse {
  text: string;
  source?: string;
}

export interface MealPlanRequest {
  goal: string;
  preference: string;
  restrictions: string;
}

export async function scanFood(request: ScanRequest): Promise<ScanResult> {
  return postJson<ScanResult, ScanRequest>("/api/scan", request);
}

export async function sendExpertChat(
  request: ExpertChatRequest,
): Promise<ExpertChatResponse> {
  return postJson<ExpertChatResponse, ExpertChatRequest>("/api/expert-chat", request);
}

export async function generateMealPlan(
  request: MealPlanRequest,
): Promise<MealItem[]> {
  return postJson<MealItem[], MealPlanRequest>("/api/generate-plan", request);
}
