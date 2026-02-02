"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Header() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious();
        if (latest > previous && latest > 80) setHidden(true);
        else setHidden(false);
    });

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
    }, [menuOpen]);

    return (
        <>
            <motion.header
                variants={{
                    visible: { y: 0 },
                    hidden: { y: "-100%" },
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="sticky top-0 z-50 bg-cream/20">
                <div className="px-10 py-10 lg:px-14 lg:py-4 flex items-center justify-between">

                    <div className="flex items-center gap-4">
                        <button
                            aria-label="Menu"
                            className="lg:hidden flex w-6 h-4 relative cursor-pointer"
                            onClick={() => setMenuOpen(!menuOpen)}>
                            <motion.span
                                className="absolute left-0 top-0 w-6 h-px bg-[var(--color-primary)]"
                                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }}
                                transition={{ duration: 0.3 }}
                            />
                            <motion.span
                                className="absolute left-0 top-0 w-6 h-px bg-[var(--color-primary)]"
                                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? 6 : 8 }}
                                transition={{ duration: 0.3 }}
                            />
                        </button>

                        <h1 className="hidden lg:block text-3xl font-medium text-[var(--color-primary)] cursor-pointer">
                        Lilac Template
                        </h1>
                    </div>

                    <h1 className="lg:hidden text-lg font-medium text-[var(--color-primary)] cursor-pointer">
                        Lilac Template
                    </h1>

                    <nav className="hidden lg:flex gap-12 text-lg text-[var(--color-primary)]">
                        <a className="hover:opacity-60 transition">Blog</a>
                        <a className="hover:opacity-60 transition">Contact</a>
                    </nav>
                </div>
            </motion.header>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="fixed inset-0 bg-[var(--color-cream)] flex items-center justify-center lg:hidden">
                        <div className="flex flex-col justify-center items-center gap-8 text-4xl font-medium text-[var(--color-primary)]">
                            <motion.a initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="cursor-pointer">
                                Blog
                            </motion.a>
                            <motion.a initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="cursor-pointer">
                                Contact
                            </motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
