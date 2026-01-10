import Onboarding from "@/components/Onboarding";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Diagnóstico Personalizado | HealtlyNail",
    description: "Descubre el tratamiento ideal para tus uñas en menos de 2 minutos.",
};

export default function OnboardingPage() {
    return <Onboarding />;
}
