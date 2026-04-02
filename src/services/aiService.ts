import { Property, Booking } from "../types";

/* ---------------- MOCK AI INSIGHTS ---------------- */

export async function generatePropertyInsights(
  properties: Property[],
  bookings: Booking[]
) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const insights = [
        {
          title: "High Demand Opportunity",
          description:
            "Your Goa properties are experiencing high demand. Increasing prices slightly can boost revenue.",
          type: "positive",
          action: "Increase Price",
        },
        {
          title: "Low Occupancy Alert",
          description:
            "Some properties have low occupancy. Consider offering discounts or promotions.",
          type: "negative",
          action: "Apply Discount",
        },
        {
          title: "Stable Performance",
          description:
            "Your portfolio is performing steadily. Focus on marketing to improve bookings further.",
          type: "neutral",
        },
      ];

      resolve(insights);
    }, 1000); // simulate AI delay
  });
}

/* ---------------- MOCK AI CHAT ---------------- */

export async function askAIAboutPortfolio(
  query: string,
  properties: Property[]
) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const q = query.toLowerCase();

      if (q.includes("revenue")) {
        resolve(
          "To increase revenue, implement dynamic pricing. Increase rates during weekends and peak seasons, and offer discounts during low demand."
        );
      } else if (q.includes("occupancy")) {
        resolve(
          "To improve occupancy, consider promotional discounts, better listing visibility, and partnerships with travel platforms."
        );
      } else if (q.includes("best property")) {
        resolve(
          "Your Goa Beach Villa appears to be your best-performing property based on occupancy and revenue trends."
        );
      } else if (q.includes("low occupancy")) {
        resolve(
          "Low occupancy detected. You should run limited-time discounts and improve marketing strategies."
        );
      } else {
        resolve(
          "Based on your portfolio, optimizing pricing strategies and improving occupancy rates can significantly enhance performance."
        );
      }
    }, 1000); // simulate AI delay
  });
}