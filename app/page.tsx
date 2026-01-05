import BookingConsultation from "@/components/BookingConsultation";
import ChefSpotlight from "@/components/ChefSpotlight";
import Curations from "@/components/Curations";
import Hero from "@/components/Hero";
import LogisticsOfLuxury from "@/components/LogisticOfLuxury";
import SignatureMenuExplorer from "@/components/SignatureMenuexplorer";
import SocialProof from "@/components/SocialProof";
import React from "react";

const page = () => {
  return (
    <div>
      <Hero></Hero>
      <Curations />
      <LogisticsOfLuxury />
      <SignatureMenuExplorer/>
      <ChefSpotlight/>
      <SocialProof/>
      <BookingConsultation/>
    </div>
  );
};

export default page;
