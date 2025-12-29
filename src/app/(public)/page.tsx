'use client'

import PricingCards from "@/components/landing/PricingCards";
import AccountDetails from "../../components/landing/AccountDetails";
import ContactForm from "../../components/landing/ContactForms";
import Customers from "../../components/landing/Customers";
import Features from "../../components/landing/Features";
import FloatingChat from "../../components/landing/FloatingChat";
import Hero from "../../components/landing/Hero";
import Testimonials from "../../components/landing/Testimonials";
import { UserGuideSteps } from "@/components/landing/UserGuideSteps";
  
export default function LandingPage() {

  return (
    <>
      <Hero />
      <UserGuideSteps/>
      <Customers />
      <PricingCards/>
      <AccountDetails />
      <Features />
      <Testimonials />
      <ContactForm />
      <FloatingChat />
    </>
  );
}
