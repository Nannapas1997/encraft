"use client";
import Image from "next/image";
import { Container } from "@mui/material";
import { useState, useRef, useEffect } from "react";
import Link from 'next/link';

export default function AdminHeader() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <>
            <header className="relative z-50 bg-white ">
                <Container
                    maxWidth="xl"
                    className="w-full h-auto py-4"
                >
                    <div className="flex flex-row justify-between items-center">
                        {/* Logo */}
                        <Image src="/logo.png" alt="Encraft logo" width={150} height={30} />

                        {/* Profile Image */}
                        <div className="relative" ref={menuRef}>
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="focus:outline-none transition-transform "
                            >
                                <Image
                                    src="/woman2.svg"
                                    alt="admin"
                                    width={50}
                                    height={50}
                                    className="rounded-full cursor-pointer hover:opacity-90 transition-all border-2 border-gray-200"
                                />
                            </button>
                        </div>
                    </div>
                </Container>
            </header>
        </>
    );
}
