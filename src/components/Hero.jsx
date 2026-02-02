"use client";

import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";
import Image from "next/image";

const slideUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
        duration: 0.5,
        ease: "easeOut",
        delay,
        },
    }),
};

export default function Hero() {
    return (
        <section className="bg-[var(--color-cream)]">
            <div className="px-6 lg:px-16 pt-10">
                <div className="flex flex-col sm:flex-row gap-4 md:gap-10 lg:gap-16">
                    <div className="w-full md:w-[40%] lg:w-1/2 flex justify-center lg:justify-start">
                        <motion.div
                            custom={0}
                            variants={slideUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="overflow-hidden rounded-tl-full rounded-tr-full">
                            <Image
                                src="/hero.webp"
                                alt="Lilac flowers"
                                width={560}
                                height={820}
                                className="object-cover w-45 sm:w-140 h-70 lg:h-205 sm:h-120"
                                priority
                            />
                        </motion.div>
                    </div>
                    <div className="w-full md:w-[60%] lg:w-1/2 flex flex-col justify-center items-center lg:items-start">
                        <div className="flex flex-col justify-center text-center gap-6 sm:gap-8 mb-0 lg:mb-40">

                            <motion.h2
                                custom={0.15}
                                variants={slideUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="text-4xl sm:text-5xl lg:text-[60px] font-semibold text-[var(--color-primary)] leading-[1.15] tracking-widest"
                            >
                                Live your life <br /> in full bloom
                            </motion.h2>

                            <motion.p
                                custom={0.17}
                                variants={slideUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="text-base lg:text-lg text-[var(--color-primary)] max-w-md mx-auto lg:mx-0 sm:tracking-wider"
                            >
                                Therapy for Adults in Minneapolis, MN.
                            </motion.p>

                            <motion.div
                                custom={0.3}
                                variants={slideUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                <button className="px-6 py-2.5 border border-[var(--color-border)] text-sm tracking-wide text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition duration-1000 ease-in-out outline-none cursor-pointer">
                                    <div className="flex items-center gap-2">
                                        CONNECT WITH ME <MoveRight strokeWidth={1} />
                                    </div>
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
