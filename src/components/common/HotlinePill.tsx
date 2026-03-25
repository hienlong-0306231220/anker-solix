"use client"

import { Phone } from "lucide-react"
import { motion } from "framer-motion"

export default function HotlinePill() {
    // Placeholder hotline number - replace with actual when available
    // or fetch from API/Context if global state is available
    const hotline = "0938.869.759"

    return (
        <motion.div
            className="fixed bottom-20 right-6 desktop:bottom-6 desktop:left-6 z-50 flex items-center gap-3 fix-scroll-layout-shift-right"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
        >
            <motion.a
                href={`tel:${hotline.replace(/\./g, '')}`}
                className="group relative flex items-center gap-2 rounded-full bg-primary pl-1 pr-1 py-1 desktop:pr-4 text-white shadow-lg transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                {/* Ping animation effect */}
                <span className="absolute -right-1 -top-1 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-red-400"></span>
                </span>

                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-primary">
                    <Phone className="h-4 w-4 fill-current" />
                </div>

                <span className="hidden desktop:block font-bold tracking-wide">
                    {hotline}
                </span>

                {/* Shine effect */}
                <div className="absolute inset-0 -z-10 overflow-hidden rounded-full">
                    <div className="absolute -left-full top-0 h-full w-1/2 bg-red-400 group-hover:animate-shine" />
                </div>
            </motion.a>
        </motion.div>
    )
}
