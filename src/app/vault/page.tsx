import type { Metadata } from "next";

import VaultPage from "@/components/vault/VaultPage";

export const metadata: Metadata = {
  title: "Vault of AI · PiFo",
  description:
    "15 minutes daily. Master AI by building real use-cases. Go from zero to building real AI products & workflows confidently.",
};

export default function Page() {
  return <VaultPage />;
}
