import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DonateFlow from "@/components/donate/DonateFlow";

export const metadata: Metadata = {
  title: "Donate — PiFo",
  description:
    "PiFo is a not-for-profit. Everything you give goes directly to making great education accessible to those who can't afford it.",
};

export default function DonatePage() {
  return (
    <>
      <Navbar />
      <main>
        <DonateFlow />
      </main>
      <Footer />
    </>
  );
}
