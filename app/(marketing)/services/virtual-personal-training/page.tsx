import { ServiceDetail, serviceMetadata } from "@/components/marketing/ServiceDetail";

export const metadata = serviceMetadata("virtual-personal-training");

export default function VirtualPersonalTrainingPage() {
  return <ServiceDetail slug="virtual-personal-training" />;
}
