/**
 * Calculator Global Configuration Constants
 */

// Price required in INR to reveal each calculated answer
export const ANSWER_UNLOCK_PRICE_INR = 19;

// UPI Payment Configuration
export const UPI_ID = "shouryapatil069@okhdfcbank";
export const UPI_NAME = "shourya patil";
export const UPI_DEEPLINK = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_NAME)}&am=${ANSWER_UNLOCK_PRICE_INR}&cu=INR&tn=Unlock%20Calculator%20Answer`;

// Application Branding
export const APP_NAME = "Calculator";
export const APP_SUBTITLE = "Math is free. Answers aren't.";
export const HUMOROUS_QUOTE = "Knowledge has a price. Apparently it's ₹19.";
export const SUCCESS_SUBTITLE = "₹19 well spent.";
