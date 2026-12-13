
import type { Metadata } from "next";
import ServicesPage from "@/components/services/ServicesPage";

export const metadata: Metadata = {
  title: "Services | Srivatsa Bhat",
  description:
    "Web development, landing pages, SaaS products, e-commerce, booking platforms and product UI design.",
};

export default function Page() {
  return <ServicesPage />;
}
