"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/ace-input";
import { Textarea } from "./ui/ace-textarea";
import { useToast } from "./ui/use-toast";

// --- Types & Options ---

type FormData = {
    fullName: string;
    email: string;
    phone: string;
    company: string;
    jobTitle: string;
    region: string;
    preferredContact: string;
    services: string[];
    achieve: string;
    engagementType: string;
    currentStage: string;
    systemDescription: string;
    technologies: string;
    compliance: string[];
    timeline: string;
    budget: string;
    successCriteria: string;
    source: string;
    anythingElse: string;
    nextStep: string;
    consent: boolean;
};

const INITIAL_DATA: FormData = {
    fullName: "",
    email: "",
    phone: "",
    company: "",
    jobTitle: "",
    region: "",
    preferredContact: "",
    services: [],
    achieve: "",
    engagementType: "",
    currentStage: "",
    systemDescription: "",
    technologies: "",
    compliance: [],
    timeline: "",
    budget: "",
    successCriteria: "",
    source: "",
    anythingElse: "",
    nextStep: "",
    consent: false,
};

const SERVICES_OPTIONS = [
    "Cybersecurity Consulting & Strategy",
    "Vulnerability Assessment / Gap Analysis",
    "Penetration Testing",
    "Smart Contract / Blockchain Security Audit",
    "Blockchain / Web3 Architecture",
    "AI / Machine Learning",
    "Data Engineering / Data Platforms",
    "Cloud / Virtualisation / HPC",
    "Software / dApp Development",
    "DevSecOps / CI/CD",
    "IT Governance & Compliance",
    "Business Continuity / Disaster Recovery",
    "ICT Operations / Infrastructure",
    "Corporate Training",
    "Technical Research / Mentorship",
    "Other",
];

const COMPLIANCE_OPTIONS = [
    "ISO/IEC 27001",
    "NIST",
    "NIST SP 800-53",
    "OWASP",
    "NICE",
    "DoD 8140/8570",
    "ISO/IEC 27017",
    "ISO/IEC 27018",
    "Other",
    "None / Not sure",
];

const CONTACT_METHODS = ["Email", "WhatsApp", "Telegram", "Call"];
const ENGAGEMENT_TYPES = [
    "Consultation / Advisory",
    "Security Assessment / Audit",
    "Architecture & Engineering",
    "Software / AI Development",
    "Infrastructure / Cloud",
    "Compliance / Governance",
    "Training / Mentorship",
    "Long-term Technical Partnership",
    "Not sure yet",
];
const STAGES = [
    "Exploring an idea",
    "Planning",
    "Proof of Concept",
    "Existing System / Production",
    "Scaling / Optimisation",
    "Remediation / Recovery",
];
const TIMELINES = [
    "ASAP / Critical",
    "Within 2 weeks",
    "Within 1 month",
    "1–3 months",
    "3–6 months",
    "Exploratory / No fixed timeline",
];
const BUDGETS = [
    "Under USD 2,500",
    "USD 2,500–10,000",
    "USD 10,000–25,000",
    "USD 25,000–50,000",
    "USD 50,000+",
    "Prefer to discuss",
];
const SOURCES = [
    "Referral",
    "LinkedIn",
    "Google / Search",
    "GitHub",
    "Conference / Event",
    "Existing Network",
    "Other",
];
const NEXT_STEPS = [
    "Schedule a discovery call",
    "Email discussion",
    "WhatsApp conversation",
    "Technical consultation",
    "I'm just exploring options",
];

export const TechnicalEngagementForm = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSucceeded, setIsSucceeded] = useState(false);
    const [submissionError, setSubmissionError] = useState<string | null>(null);
    const { toast } = useToast();

    const validateStep = (currentStep: number) => {
        const newErrors: Partial<Record<keyof FormData, string>> = {};

        if (currentStep === 1) {
            if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
            if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
                newErrors.email = "Valid work email is required";
            if (!formData.company.trim()) newErrors.company = "Company/Organisation is required";
            if (!formData.region.trim()) newErrors.region = "Country/Region is required";
            if (!formData.preferredContact) newErrors.preferredContact = "Preferred contact method is required";
        }

        if (currentStep === 2) {
            if (formData.services.length === 0) newErrors.services = "Select at least one service";
            if (!formData.achieve.trim() || formData.achieve.length < 30)
                newErrors.achieve = "Please provide at least 30 characters describing your goals";
            if (!formData.engagementType) newErrors.engagementType = "Engagement type is required";
            if (!formData.currentStage) newErrors.currentStage = "Current stage is required";
        }

        if (currentStep === 3) {
            if (!formData.timeline) newErrors.timeline = "Desired timeline is required";
            if (!formData.nextStep) newErrors.nextStep = "Preferred next step is required";
            if (!formData.consent) newErrors.consent = "You must agree to the terms to proceed";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validateStep(step)) {
            setStep((s) => s + 1);
        }
    };

    const handleBack = (e: React.MouseEvent) => {
        e.preventDefault();
        setStep((s) => s - 1);
    };

    const handleChange = (name: keyof FormData, value: any) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => {
                const updated = { ...prev };
                delete updated[name];
                return updated;
            });
        }
    };

    const toggleMultiSelect = (name: "services" | "compliance", value: string) => {
        const current = formData[name];
        const updated = current.includes(value)
            ? current.filter((i) => i !== value)
            : [...current, value];
        handleChange(name, updated);
    };

    const onFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmissionError(null);

        if (validateStep(3)) {
            setIsSubmitting(true);

            const rawFormId = process.env.NEXT_PUBLIC_FORMSPREE_ID || "xnpaplkz";
            const formId = rawFormId.includes("formspree.io/f/") ? rawFormId.split("formspree.io/f/")[1] : rawFormId;
            
            try {
                const response = await fetch(`https://formspree.io/f/${formId}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    setIsSucceeded(true);
                    toast({
                        title: "Success",
                        description: "Engagement initiated successfully.",
                    });
                } else {
                    const data = await response.json();
                    setSubmissionError(data.error || "Submission failed. Please try again.");
                }
            } catch (error) {
                setSubmissionError("Connection Error: Failed to reach the server.");
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    if (isSucceeded) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 p-8 md:p-12 rounded-3xl shadow-xl text-center max-w-2xl mx-auto"
            >
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-neutral-900 dark:text-white">Engagement Initiated</h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed">
                    Thank you for reaching out. Your inquiry has been received and I will review the technical requirements shortly.
                    I will contact you via <span className="text-blue-500 font-semibold">{formData.preferredContact}</span> as requested.
                </p>
                <Button
                    onClick={() => window.location.href = "/"}
                    className="mt-8 bg-neutral-900 dark:bg-white text-white dark:text-black hover:opacity-90 transition-opacity rounded-xl px-8"
                >
                    Return Home
                </Button>
            </motion.div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            {/* Progress Indicator */}
            <div className="flex items-center justify-center gap-4 md:gap-8 mb-12">
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center gap-2">
                        <div
                            className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
                                step === s
                                    ? "bg-blue-600 text-white scale-110 shadow-lg shadow-blue-500/20"
                                    : step > s
                                    ? "bg-emerald-500 text-white"
                                    : "bg-neutral-200 dark:bg-zinc-800 text-neutral-500"
                            )}
                        >
                            {step > s ? <Check className="w-4 h-4" /> : s}
                        </div>
                        <span
                            className={cn(
                                "hidden md:block text-sm font-medium transition-colors",
                                step === s ? "text-neutral-900 dark:text-white" : "text-neutral-400"
                            )}
                        >
                            {s === 1 ? "About You" : s === 2 ? "Your Challenge" : "Engagement"}
                        </span>
                        {s < 3 && <div className="hidden md:block w-8 h-px bg-neutral-200 dark:bg-zinc-800" />}
                    </div>
                ))}
            </div>

            <form onSubmit={onFormSubmit} className="space-y-8 bg-white dark:bg-zinc-900/50 border border-neutral-200 dark:border-zinc-800 p-6 md:p-10 rounded-3xl shadow-sm relative z-[103]">
                {/* Formspree Honeypot */}
                <input type="text" name="_gotcha" style={{ display: "none" }} />
                
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="fullName" className="required">Full Name</Label>
                                    <Input
                                        id="fullName"
                                        placeholder="John Doe"
                                        value={formData.fullName}
                                        onChange={(e) => handleChange("fullName", e.target.value)}
                                        className={errors.fullName ? "border-red-500" : ""}
                                    />
                                    {errors.fullName && <p className="text-xs text-red-500">{errors.fullName}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="required">Work Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="john@company.com"
                                        value={formData.email}
                                        onChange={(e) => handleChange("email", e.target.value)}
                                        className={errors.email ? "border-red-500" : ""}
                                    />
                                    {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone / WhatsApp (Optional)</Label>
                                    <Input
                                        id="phone"
                                        placeholder="+1..."
                                        value={formData.phone}
                                        onChange={(e) => handleChange("phone", e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="company" className="required">Company / Organisation</Label>
                                    <Input
                                        id="company"
                                        placeholder="Tech Corp"
                                        value={formData.company}
                                        onChange={(e) => handleChange("company", e.target.value)}
                                        className={errors.company ? "border-red-500" : ""}
                                    />
                                    {errors.company && <p className="text-xs text-red-500">{errors.company}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="jobTitle">Job Title / Role (Optional)</Label>
                                    <Input
                                        id="jobTitle"
                                        placeholder="CTO / Engineer"
                                        value={formData.jobTitle}
                                        onChange={(e) => handleChange("jobTitle", e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="region" className="required">Country / Region</Label>
                                    <Input
                                        id="region"
                                        placeholder="Global"
                                        value={formData.region}
                                        onChange={(e) => handleChange("region", e.target.value)}
                                        className={errors.region ? "border-red-500" : ""}
                                    />
                                    {errors.region && <p className="text-xs text-red-500">{errors.region}</p>}
                                </div>
                            </div>
                            <div className="space-y-3">
                                <Label className="required">Preferred Contact Method</Label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {CONTACT_METHODS.map((method) => (
                                        <button
                                            key={method}
                                            type="button"
                                            onClick={() => handleChange("preferredContact", method)}
                                            className={cn(
                                                "px-4 py-2 rounded-xl border text-sm transition-all",
                                                formData.preferredContact === method
                                                    ? "bg-blue-600 border-blue-600 text-white"
                                                    : "bg-white dark:bg-zinc-800 border-neutral-200 dark:border-zinc-700 text-neutral-600 dark:text-neutral-400 hover:border-blue-400"
                                            )}
                                        >
                                            {method}
                                        </button>
                                    ))}
                                </div>
                                {errors.preferredContact && <p className="text-xs text-red-500">{errors.preferredContact}</p>}
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="space-y-4">
                                <Label className="required text-base font-bold">Services / Areas of Assistance (Select all that apply)</Label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {SERVICES_OPTIONS.map((service) => (
                                        <div
                                            key={service}
                                            onClick={() => toggleMultiSelect("services", service)}
                                            className={cn(
                                                "flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all",
                                                formData.services.includes(service)
                                                    ? "bg-blue-50 dark:bg-blue-900/20 border-blue-400 text-blue-700 dark:text-blue-300"
                                                    : "bg-white dark:bg-zinc-800 border-neutral-200 dark:border-zinc-700 text-neutral-600 dark:text-neutral-400 hover:border-neutral-300"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-5 h-5 rounded border flex items-center justify-center",
                                                formData.services.includes(service) ? "bg-blue-600 border-blue-600" : "bg-transparent border-neutral-300"
                                            )}>
                                                {formData.services.includes(service) && <Check className="w-3 h-3 text-white" />}
                                            </div>
                                            <span className="text-sm">{service}</span>
                                        </div>
                                    ))}
                                </div>
                                {errors.services && <p className="text-xs text-red-500">{errors.services}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="achieve" className="required">What are you looking to achieve?</Label>
                                <Textarea
                                    id="achieve"
                                    placeholder="Please describe the business or technical problem you're looking to solve..."
                                    rows={4}
                                    value={formData.achieve}
                                    onChange={(e) => handleChange("achieve", e.target.value)}
                                    className={cn("min-h-[120px]", errors.achieve ? "border-red-500" : "")}
                                />
                                <div className="flex justify-between mt-1">
                                    {errors.achieve && <p className="text-xs text-red-500">{errors.achieve}</p>}
                                    <p className={cn("text-[10px] ml-auto", formData.achieve.length < 30 ? "text-neutral-400" : "text-emerald-500")}>
                                        {formData.achieve.length}/30 min characters
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <Label className="required">Engagement Type</Label>
                                    <select
                                        className="w-full bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-xl px-4 py-2 text-sm text-neutral-600 dark:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        value={formData.engagementType}
                                        onChange={(e) => handleChange("engagementType", e.target.value)}
                                    >
                                        <option value="">Select type...</option>
                                        {ENGAGEMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                    {errors.engagementType && <p className="text-xs text-red-500">{errors.engagementType}</p>}
                                </div>
                                <div className="space-y-3">
                                    <Label className="required">Current Stage</Label>
                                    <select
                                        className="w-full bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-xl px-4 py-2 text-sm text-neutral-600 dark:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        value={formData.currentStage}
                                        onChange={(e) => handleChange("currentStage", e.target.value)}
                                    >
                                        <option value="">Select stage...</option>
                                        {STAGES.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                    {errors.currentStage && <p className="text-xs text-red-500">{errors.currentStage}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="systemDescription">Project / System Description</Label>
                                <Textarea
                                    id="systemDescription"
                                    placeholder="Describe the relevant system, infrastructure, product, protocol, or organisation..."
                                    value={formData.systemDescription}
                                    onChange={(e) => handleChange("systemDescription", e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="technologies">Key Technologies / Platforms (Optional)</Label>
                                <Input
                                    id="technologies"
                                    placeholder="AWS, Kubernetes, Solidity, Python, Cisco..."
                                    value={formData.technologies}
                                    onChange={(e) => handleChange("technologies", e.target.value)}
                                />
                            </div>

                            <div className="space-y-4">
                                <Label className="text-sm font-bold">Relevant Standards / Compliance Requirements</Label>
                                <div className="flex flex-wrap gap-2">
                                    {COMPLIANCE_OPTIONS.map((opt) => (
                                        <div
                                            key={opt}
                                            onClick={() => toggleMultiSelect("compliance", opt)}
                                            className={cn(
                                                "px-3 py-1.5 rounded-full border text-xs cursor-pointer transition-all",
                                                formData.compliance.includes(opt)
                                                    ? "bg-blue-600 border-blue-600 text-white"
                                                    : "bg-white dark:bg-zinc-800 border-neutral-200 dark:border-zinc-700 text-neutral-600 dark:text-neutral-400"
                                            )}
                                        >
                                            {opt}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <Label className="required">Desired Timeline</Label>
                                    <select
                                        className="w-full bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-xl px-4 py-2 text-sm text-neutral-600 dark:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        value={formData.timeline}
                                        onChange={(e) => handleChange("timeline", e.target.value)}
                                    >
                                        <option value="">Select timeline...</option>
                                        {TIMELINES.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                    {errors.timeline && <p className="text-xs text-red-500">{errors.timeline}</p>}
                                </div>
                                <div className="space-y-3">
                                    <Label>Estimated Project Scope / Budget (Optional)</Label>
                                    <select
                                        className="w-full bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-xl px-4 py-2 text-sm text-neutral-600 dark:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        value={formData.budget}
                                        onChange={(e) => handleChange("budget", e.target.value)}
                                    >
                                        <option value="">Select budget range...</option>
                                        {BUDGETS.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="successCriteria">What would a successful engagement look like?</Label>
                                <Textarea
                                    id="successCriteria"
                                    placeholder="Describe the desired outcomes and metrics for success..."
                                    value={formData.successCriteria}
                                    onChange={(e) => handleChange("successCriteria", e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <Label>How did you hear about me?</Label>
                                    <select
                                        className="w-full bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-xl px-4 py-2 text-sm text-neutral-600 dark:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        value={formData.source}
                                        onChange={(e) => handleChange("source", e.target.value)}
                                    >
                                        <option value="">Select source...</option>
                                        {SOURCES.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <Label className="required">Preferred Next Step</Label>
                                    <select
                                        className="w-full bg-white dark:bg-zinc-800 border border-neutral-200 dark:border-zinc-700 rounded-xl px-4 py-2 text-sm text-neutral-600 dark:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        value={formData.nextStep}
                                        onChange={(e) => handleChange("nextStep", e.target.value)}
                                    >
                                        <option value="">Select step...</option>
                                        {NEXT_STEPS.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                    {errors.nextStep && <p className="text-xs text-red-500">{errors.nextStep}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="anythingElse">Anything else I should know? (Optional)</Label>
                                <Textarea
                                    id="anythingElse"
                                    placeholder="Any additional context or specific requirements..."
                                    value={formData.anythingElse}
                                    onChange={(e) => handleChange("anythingElse", e.target.value)}
                                />
                            </div>

                            <div className="pt-4 border-t border-neutral-200 dark:border-zinc-800">
                                <label className="flex items-start gap-3 cursor-pointer group">
                                    <div className={cn(
                                        "mt-1 w-5 h-5 rounded border flex items-center justify-center transition-all",
                                        formData.consent
                                            ? "bg-blue-600 border-blue-600"
                                            : "bg-white dark:bg-zinc-800 border-neutral-300 dark:border-zinc-700 group-hover:border-blue-400"
                                    )}
                                        onClick={() => handleChange("consent", !formData.consent)}
                                    >
                                        {formData.consent && <Check className="w-3 h-3 text-white" />}
                                    </div>
                                    <span className="text-sm text-neutral-600 dark:text-neutral-400 select-none">
                                        I agree to be contacted regarding this enquiry and acknowledge the{" "}
                                        <Link href="/privacy" className="text-blue-500 hover:underline">Privacy Policy</Link> and <Link href="/terms" className="text-blue-500 hover:underline">Terms of Service</Link>.
                                    </span>
                                </label>
                                {errors.consent && <p className="text-xs text-red-500 mt-2">{errors.consent}</p>}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-neutral-200 dark:border-zinc-800">
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={handleBack}
                        disabled={step === 1 || isSubmitting}
                        className={cn(
                            "flex items-center gap-2 px-6 rounded-xl",
                            step === 1 ? "opacity-0 pointer-events-none" : ""
                        )}
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Back
                    </Button>

                    {step < 3 ? (
                        <Button
                            type="button"
                            onClick={handleNext}
                            className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 px-8 rounded-xl shadow-lg shadow-blue-500/20"
                        >
                            Next Step
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    ) : (
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-neutral-900 dark:bg-white text-white dark:text-black hover:opacity-90 flex items-center gap-2 px-8 rounded-xl shadow-lg shadow-black/10 dark:shadow-white/10"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    SUBMITTING...
                                </>
                            ) : (
                                <>
                                    Initiate an Engagement
                                    <Send className="w-4 h-4 ml-1" />
                                </>
                            )}
                        </Button>
                    )}
                </div>

                {submissionError && (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl mt-4">
                        <p className="text-sm text-red-600 dark:text-red-400 font-medium text-center">
                            {submissionError}
                        </p>
                    </div>
                )}
            </form>
        </div>
    );
};
