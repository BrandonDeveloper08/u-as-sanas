"use client";

import React, { useState, useEffect } from "react";
import { Check, Clock, AlertCircle, ArrowRight, ShieldCheck, ChevronRight, Calculator, Activity, Star, FileText, Smartphone, BookOpen, Calendar, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

// --- Types & Constants ---

type Severity = "LEVE" | "MODERADO" | "GRAVE";

interface OnboardingState {
    problem: string | null;
    duration: string | null; // "<3m", "3-12m", ">1y"
    habits: string[];
}

interface ProductItem {
    name: string;
    img?: string;
    pdf?: string;
    link?: string;
    icon?: any;
}

interface SeverityDetails {
    title: string;
    target: string | null;
    items: ProductItem[];
    guarantee: string;
    price: string;
    link: string;
    guaranteeColor: string;
}

const STEPS = {
    PROBLEM: 1,
    SEVERITY: 2,
    CONTEXT: 3,
    RESULT: 4,
};

// --- UX Comments ---
// 1. "Immediate Empathy": The first screen focuses on identification, not medical jargon.
// 2. "Segmentation": We capture severity early to tailor the result, crucial for trust.
// 3. "Authority": Asking about habits implies a deep diagnostic process.
// 4. "Urgency & Scarcity": The timer and unique offer breakdown drive action.

export default function Onboarding() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<OnboardingState>({
        problem: null,
        duration: null,
        habits: [],
    });
    const [isAnimating, setIsAnimating] = useState(false);

    // Timer for Step 4
    const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds

    useEffect(() => {
        if (step === STEPS.RESULT && timeLeft > 0) {
            const timer = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [step, timeLeft]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    };

    const handleNext = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setStep((prev) => prev + 1);
            setIsAnimating(false);
            window.scrollTo(0, 0);
        }, 300); // Simple transition delay
    };

    const handleSelection = (field: keyof OnboardingState, value: any) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        // Auto-advance for single selection steps (Problem)
        if (step === STEPS.PROBLEM) {
            handleNext();
        }
    };

    const toggleHabit = (habit: string) => {
        setFormData((prev) => {
            const exists = prev.habits.includes(habit);
            return {
                ...prev,
                habits: exists
                    ? prev.habits.filter((h) => h !== habit)
                    : [...prev.habits, habit],
            };
        });
    };

    const calculateSeverity = (): Severity => {
        const { duration } = formData;
        if (duration === "<3m") return "LEVE";
        if (duration === "3-12m") return "MODERADO";
        return "GRAVE";
    };

    const severity = calculateSeverity();

    // --- Components for each step ---

    const StepIndicator = () => (
        <div className="w-full max-w-md mx-auto mb-8 px-4">
            <div className="flex justify-between text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">
                <span>Evaluación</span>
                <span>Paso {step} de 4</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                    className="h-full bg-emerald-500 transition-all duration-500 ease-out"
                    style={{ width: `${(step / 4) * 100}%` }}
                />
            </div>
        </div>
    );

    // Step 1: Identification
    const renderStep1 = () => (
        <div className="space-y-6">
            <div className="text-center space-y-4">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                    Tus uñas dicen más de tu salud de lo que imaginas
                </h1>
                <p className="text-xl text-emerald-700 font-medium">
                    ¿Qué notas en tus uñas?
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                    "Uñas amarillas",
                    "Uñas gruesas",
                    "Uñas quebradizas",
                    "Picazón o mal olor",
                    "No estoy seguro",
                ].map((option) => (
                    <button
                        key={option}
                        onClick={() => handleSelection("problem", option)}
                        className="p-6 rounded-xl border-2 border-gray-100 bg-white hover:border-emerald-500 hover:shadow-lg transition-all duration-200 text-left group flex items-center justify-between"
                    >
                        <span className="text-lg font-medium text-gray-700 group-hover:text-emerald-700">
                            {option}
                        </span>
                        <div className="w-6 h-6 rounded-full border border-gray-200 group-hover:border-emerald-500 group-hover:bg-emerald-50 flex items-center justify-center">
                            <ChevronRight className="w-4 h-4 text-transparent group-hover:text-emerald-500" />
                        </div>
                    </button>
                ))}
            </div>
            <p className="text-center text-sm text-gray-400 italic">
                Selecciona la opción que más se parece a tu caso
            </p>
        </div>
    );

    // Step 2: Severity
    const renderStep2 = () => (
        <div className="space-y-8">
            <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    ¿Desde cuándo tienes este problema?
                </h2>
                <p className="text-gray-500">
                    El tiempo es clave para elegir el tratamiento correcto
                </p>
            </div>

            <div className="space-y-4">
                {[
                    { label: "Menos de 3 meses", value: "<3m", sub: "Posible caso LEVE" },
                    { label: "3 a 12 meses", value: "3-12m", sub: "Posible caso MODERADO" },
                    { label: "Más de 1 año", value: ">1y", sub: "Posible caso GRAVE" },
                ].map((opt) => (
                    <button
                        key={opt.value}
                        onClick={() => {
                            handleSelection("duration", opt.value);
                            handleNext();
                        }}
                        className="w-full p-6 h-auto rounded-xl border-2 border-gray-100 bg-white hover:border-emerald-500 hover:bg-emerald-50/10 transition-all duration-200 text-left flex items-center justify-between"
                    >
                        <div>
                            <span className="block text-xl font-bold text-gray-900 mb-1">
                                {opt.label}
                            </span>
                            <span className="text-sm font-medium text-emerald-600 bg-emerald-100 px-2 py-1 rounded inline-block">
                                {opt.sub}
                            </span>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-300" />
                    </button>
                ))}
            </div>
        </div>
    );

    // Step 3: Context
    const renderStep3 = () => (
        <div className="space-y-8">
            <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    Esto nos ayuda a ajustar tu tratamiento
                </h2>
                <p className="text-gray-500">
                    Selecciona todas las que apliquen
                </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
                {[
                    "Uso zapatos cerrados muchas horas",
                    "Uso piscinas o gimnasios",
                    "Me hago manicure/pedicure frecuente",
                    "Ya probé otros tratamientos y no funcionaron",
                ].map((habit) => (
                    <label
                        key={habit}
                        className={cn(
                            "flex items-center p-5 rounded-xl border-2 cursor-pointer transition-all duration-200",
                            formData.habits.includes(habit)
                                ? "border-emerald-500 bg-emerald-50"
                                : "border-gray-100 bg-white hover:border-gray-200"
                        )}
                    >
                        <div className={cn(
                            "w-6 h-6 rounded border flex items-center justify-center mr-4 transition-colors",
                            formData.habits.includes(habit) ? "bg-emerald-500 border-emerald-500" : "bg-white border-gray-300"
                        )}>
                            {formData.habits.includes(habit) && <Check className="w-4 h-4 text-white" />}
                        </div>
                        <input
                            type="checkbox"
                            className="hidden"
                            checked={formData.habits.includes(habit)}
                            onChange={() => toggleHabit(habit)}
                        />
                        <span className="text-lg text-gray-800">{habit}</span>
                    </label>
                ))}
            </div>

            <button
                onClick={handleNext}
                disabled={formData.habits.length === 0}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xl py-5 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Ver mi diagnóstico
            </button>
        </div>
    );

    // Step 4: Outcome & Offer
    const renderStep4 = () => {
        const severityConfig: Record<Severity, SeverityDetails> = {
            LEVE: {
                title: "Tratamiento Inicial",
                target: "Ideal para infecciones recientes y superficiales.",
                items: [
                    { name: "Gota de terbinafina", img: "/images/terbinafina.png" },
                    { name: "Guía paso a paso: “Cómo eliminar el hongo antes de que empeore (7 min/día)”", pdf: "/images/La Rutina Diaria (7 Minutos).pdf", icon: FileText },
                    { name: "Rutina de higiene diaria (PDF + checklist)", link: "#", icon: FileText },
                    { name: "Seguimiento 14 días (WhatsApp / App / Email)", icon: Smartphone }
                ],
                guarantee: "Si en 14 días no ves mejora visible, te devolvemos el dinero.",
                price: "50 SOLES",
                link: "https://wa.me/51923982072?text=Quiero%20iniciar%20el%20tratamiento%20LEVE",
                guaranteeColor: "text-red-600 font-extrabold text-xl uppercase"
            },
            MODERADO: {
                title: "Programa Recuperación Total de Uñas",
                target: "Uñas amarillas, frágiles, engrosamiento leve, hongo avanzado pero reversible.",
                items: [
                    { name: "Gota de terbinafina", img: "/images/terbinafina.png" },
                    { name: "Guía paso a paso: “Cómo eliminar el hongo (7 min/día)”", pdf: "/images/La Rutina Diaria (7 Minutos).pdf", icon: FileText },
                    { name: "Rutina de higiene diaria", link: "#", icon: FileText },
                    { name: "Laca de terbinafina", img: "/images/laca.png" },
                    { name: "Crema para pies antifúngica", img: "/images/crema-pies.png" },
                    { name: "Máquina para cortar / limar uñas", img: "/images/maquina.png" },
                    { name: "Guía PRO: “Errores que hacen que el hongo vuelva”", icon: BookOpen },
                    { name: "Seguimiento 30 días", icon: Smartphone }
                ],
                guarantee: "30 días: O mejoras claras o no pagas.",
                price: "175 SOLES",
                link: "https://wa.me/51923982072?text=Quiero%20iniciar%20el%20tratamiento%20MODERADO",
                guaranteeColor: "text-gray-900 font-bold"
            },
            GRAVE: {
                title: "Sistema Anti-Hongos Definitivo",
                target: "Uñas gruesas, dolor, años con el problema, vergüenza al mostrar los pies.",
                items: [
                    { name: "Gota de terbinafina", img: "/images/terbinafina.png" },
                    { name: "Laca de terbinafina", img: "/images/laca.png" },
                    { name: "Crema antifúngica para pies", img: "/images/crema-pies.png" },
                    { name: "Máquina profesional para uñas", img: "/images/maquina.png" },
                    { name: "Plan completo 90 días", icon: Calendar },
                    { name: "Seguimiento VIP 90 días", icon: Star },
                    { name: "Recordatorios automáticos", icon: Bell }
                ],
                guarantee: "Si sigues el plan y no mejoras, te acompañamos GRATIS hasta lograrlo.",
                price: "300 SOLES",
                link: "https://wa.me/51923982072?text=Quiero%20iniciar%20el%20tratamiento%20GRAVE",
                guaranteeColor: "text-gray-900 font-bold"
            }
        };

        const config = severityConfig[severity];

        return (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-24 md:pb-0">
                {/* Timer Header */}
                <div className="bg-red-50 border border-red-100 rounded-xl p-4 sticky top-20 z-30 shadow-sm mx-auto max-w-sm md:max-w-none text-center">
                    <p className="text-red-600 text-xs md:text-sm font-bold uppercase tracking-wider mb-1">
                        Oferta del 50% expira en:
                    </p>
                    <div className="text-3xl font-mono font-black text-red-700 flex justify-center items-center gap-2">
                        <Clock className="w-6 h-6 animate-pulse" />
                        {formatTime(timeLeft)}
                    </div>
                </div>

                {/* Main Offer Card */}
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-emerald-50">
                    <div className="bg-emerald-600 p-6 text-white text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
                        <h2 className="text-2xl md:text-3xl font-extrabold mb-2 relative z-10">
                            {config.title}
                        </h2>
                        {config.target && (
                            <p className="text-emerald-100 text-sm font-medium relative z-10">
                                {config.target}
                            </p>
                        )}
                        {severity === "GRAVE" && (
                            <div className="absolute top-4 right-4 animate-bounce">
                                <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                                    💎 LA JOYA
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="p-6 md:p-8 space-y-8">
                        {/* What's Included */}
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <span className="text-2xl">🎁</span> Qué incluye:
                            </h3>
                            <div className="space-y-4">
                                {config.items.map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                                        {item.img ? (
                                            <div className="w-16 h-16 rounded-lg bg-gray-100 border border-gray-200 p-1 shrink-0">
                                                <img src={item.img} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                                            </div>
                                        ) : (
                                            <div className="w-16 h-16 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                                                {item.icon && <item.icon className="w-8 h-8 text-emerald-600" />}
                                            </div>
                                        )}
                                        <div className="flex-1">
                                            <p className="font-bold text-gray-800 leading-tight mb-1">
                                                {item.name}
                                            </p>
                                            {item.pdf && (
                                                <a href={item.pdf} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline font-medium flex items-center gap-1">
                                                    <FileText className="w-3 h-3" /> Ver previa
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Guarantee */}
                        <div className="text-center bg-gray-50 rounded-2xl p-6 border border-gray-100">
                            <ShieldCheck className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
                            <p className={cn("text-center leading-relaxed", config.guaranteeColor)}>
                                {config.guarantee}
                            </p>
                        </div>

                        {/* Price Anchor */}
                        <div className="text-center space-y-2">
                            <p className="text-gray-400 font-medium text-sm uppercase tracking-wide">
                                Precio Regular: <span className="line-through decoration-red-500">{parseInt(config.price) * 2} SOLES</span>
                            </p>
                            <div className="flex flex-col items-center">
                                <span className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
                                    {config.price}
                                </span>
                                <span className="bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full mt-2 animate-pulse">
                                    🔥 SOLO POR HOY
                                </span>
                            </div>
                            <p className="text-emerald-600 font-bold text-sm tracking-widest uppercase mt-2">
                                COMO UNA OFERTA IRRESISTIBLE
                            </p>
                        </div>
                    </div>

                    {/* Fixed Action Button */}
                    <div className="p-4 bg-gray-50 border-t border-gray-100 sticky bottom-0 z-20">
                        <a
                            href={config.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full bg-emerald-600 hover:bg-emerald-700 text-white text-center font-bold text-xl py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 active:scale-95"
                        >
                            INICIAR TRATAMIENTO
                        </a>
                        <p className="text-center text-xs text-gray-400 mt-2">
                            Pago seguro vía WhatsApp con asesor
                        </p>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-100">
            <div className="max-w-md mx-auto min-h-screen flex flex-col">
                {/* Navbar-ish Header */}
                <header className="p-6 flex items-center justify-center border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-40">
                    <div className="flex items-center gap-2 font-bold text-emerald-800 text-xl tracking-tight">
                        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
                            <Activity className="w-5 h-5" />
                        </div>
                        Healtly<span className="text-emerald-500">Nail</span>
                    </div>
                </header>

                <main className="flex-grow p-6 flex flex-col">
                    {step <= 3 && <StepIndicator />}

                    <div className={cn("flex-grow transition-opacity duration-300", isAnimating ? "opacity-0" : "opacity-100")}>
                        {step === STEPS.PROBLEM && renderStep1()}
                        {step === STEPS.SEVERITY && renderStep2()}
                        {step === STEPS.CONTEXT && renderStep3()}
                        {step === STEPS.RESULT && renderStep4()}
                    </div>
                </main>

                {step <= 3 && (
                    <footer className="p-6 text-center text-gray-300 text-xs">
                        <p>🔒 Tus datos están cifrados y seguros al 100%</p>
                    </footer>
                )}
            </div>
        </div>
    );
}
