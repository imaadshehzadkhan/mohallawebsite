import { Metadata } from "next";
import GetInvolvedSection from "@/components/get-involved/GetInvolvedSection";

export const metadata: Metadata = {
  title: "Get Involved | Mohalla Paatshala",
  description: "Join our mission to empower children through education. Learn how you can collaborate, volunteer, or work with us.",
};

export default function GetInvolvedPage() {
  return (
    <div className="pt-20 pb-10 bg-white">
      <GetInvolvedSection />
    </div>
  );
}