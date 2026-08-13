"use client";

import React from "react";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";

export default function LayoutWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Header />
            {children}
            <Footer />
        </>
    );
}
