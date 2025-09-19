import { Metadata } from "next";
import CentersSection from "@/components/centers/CentersSection";

export const metadata: Metadata = {
  title: "Our Centers | Mohalla Paatshala",
  description: "Learn about our current and previous centers across India where we provide quality education to children.",
};

export default function CentersPage() {
  return (
    <div className="pt-20 pb-10 bg-white">
      <CentersSection />
    </div>
  );
}