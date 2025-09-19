import WhoWeAre from "@/components/about/WhoWeAre";
import Timeline from "@/components/about/Timeline";
import TeamMembers from "@/components/about/TeamMembers";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Mohalla Paatshala",
  description: "Learn about our mission, journey, and the dedicated team behind Mohalla Paatshala.",
};

export default function AboutUs() {
  return (
    <div className="pt-20 pb-10 bg-white">
      <WhoWeAre />
      <Timeline />
      <TeamMembers />
    </div>
  );
}