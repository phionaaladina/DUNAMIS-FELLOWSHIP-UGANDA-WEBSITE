/**
 * This file is currently disabled because the project is being exported as a static site (output: 'export').
 * Server Actions do not work in static exports.
 * 
 * The partnership form now submits data directly to a Google Sheet via client-side fetch.
 */

/*
"use server";

import nodemailer from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";

interface PartnershipData {
  fullName: string;
  email: string;
  phoneNumber: string;
  givingType: string;
  amount: string;
  paymentMethod: string;
}

export async function sendPartnershipEmail(
  data: PartnershipData
): Promise<{ success: boolean; error?: string; warning?: string }> {
  // Implementation hidden to avoid build errors in static export
  return { success: true };
}
*/
