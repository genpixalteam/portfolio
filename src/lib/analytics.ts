"use client";

import { sendGTMEvent } from "@next/third-parties/google";

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() ?? "";

export function isGtmConfigured(): boolean {
  return Boolean(GTM_ID);
}

export type LeadFormType = "project_inquiry" | "chatbot_lead_form";
export type LeadSource = "website_form" | "ai_chatbot";

function pushEvent(payload: Record<string, string | number | boolean | undefined>) {
  if (!isGtmConfigured() || typeof window === "undefined") return;
  sendGTMEvent({
    ...payload,
    page_location: window.location.href,
  });
}

export function trackFormStart(params: {
  formType: LeadFormType;
  serviceSelected?: string;
}) {
  pushEvent({
    event: "form_start",
    form_type: params.formType,
    service_selected: params.serviceSelected,
  });
}

export function trackFormSubmit(params: {
  formType: LeadFormType;
  serviceSelected?: string;
}) {
  pushEvent({
    event: "form_submit",
    form_type: params.formType,
    service_selected: params.serviceSelected,
  });
}

export function trackGenerateLead(params: {
  formType: LeadFormType;
  leadSource: LeadSource;
  serviceSelected?: string;
}) {
  pushEvent({
    event: "generate_lead",
    form_type: params.formType,
    lead_source: params.leadSource,
    service_selected: params.serviceSelected,
  });
}

export function trackViewService(params: {
  serviceName: string;
  serviceSlug: string;
  viewSource: "page" | "home_tab";
}) {
  pushEvent({
    event: "view_service",
    service_name: params.serviceName,
    service_slug: params.serviceSlug,
    view_source: params.viewSource,
  });
}

export function trackViewPortfolio(params: {
  projectName: string;
  projectSlug: string;
  projectCategory: string;
}) {
  pushEvent({
    event: "view_portfolio",
    project_name: params.projectName,
    project_slug: params.projectSlug,
    project_category: params.projectCategory,
  });
}
