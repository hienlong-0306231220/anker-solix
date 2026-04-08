"use client"

import { IFooterItem } from "@/interfaces/model/IFooter.interface"
import { motion } from "framer-motion"
import { Check, ChevronRight, Globe, MapPin, Mail, Phone } from "lucide-react"
import { useGetFooter } from "@/features/footer.feature"
import Post from "@/components/common/Post"
import { Link } from "react-router-dom"

const safeLinkTarget = (url: string): "_blank" | "_self" => {
    if (!url) return "_self"
    if (url.startsWith("http") || url.startsWith("//")) return "_blank"
    return "_self"
}

const isInternalLink = (url?: string | null) => {
    if (!url) return false
    return url.startsWith("/") && !url.startsWith("//")
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
        },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,
        },
    },
}

function SocialBlock({ items }: { items: IFooterItem[] }) {
    if (!items?.length) return null

    return (
        <div className="flex flex-wrap items-center gap-3">
            {items.map((social) => (
                <motion.a
                    key={social.id}
                    href={social.url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.title}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white text-black transition hover:border-white/30 hover:bg-white/90"
                >
                    {social.icon ? (
                        <img
                            src={social.icon || "/placeholder.svg"}
                            alt={social.title}
                            className="h-5 w-5 object-contain"
                        />
                    ) : (
                        <span className="text-sm font-semibold">
                            {social.title.charAt(0).toUpperCase()}
                        </span>
                    )}
                </motion.a>
            ))}
        </div>
    )
}

function LinkList({
    title,
    items,
    withCheck = false,
}: {
    title: string
    items: IFooterItem[]
    withCheck?: boolean
}) {
    if (!items?.length) return null

    return (
        <motion.div variants={itemVariants}>
            <h3 className="mb-5 text-lg font-semibold text-white">{title}</h3>

            <ul className="space-y-3.5">
                {items.map((item) => (
                    <li key={item.id}>
                        {item.url ? (
                            isInternalLink(item.url) ? (
                                <Link
                                    to={item.url}
                                    className="group flex items-start gap-3 text-[15px] leading-6 text-white/70 transition hover:text-white"
                                >
                                    {withCheck && (
                                        <Check className="mt-1 h-4 w-4 shrink-0 text-white/50" />
                                    )}
                                    <span>{item.title}</span>
                                </Link>
                            ) : (
                                <a
                                    href={item.url}
                                    target={safeLinkTarget(item.url)}
                                    rel={safeLinkTarget(item.url) === "_blank" ? "noopener noreferrer" : undefined}
                                    className="group flex items-start gap-3 text-[15px] leading-6 text-white/70 transition hover:text-white"
                                >
                                    {withCheck && (
                                        <Check className="mt-1 h-4 w-4 shrink-0 text-white/50" />
                                    )}
                                    <span>{item.title}</span>
                                </a>
                            )
                        ) : (
                            <div className="flex items-start gap-3 text-[15px] leading-6 text-white/70">
                                {withCheck && (
                                    <Check className="mt-1 h-4 w-4 shrink-0 text-white/50" />
                                )}
                                <span>{item.title}</span>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </motion.div>
    )
}

function ContactBlock({ items }: { items: IFooterItem[] }) {
    if (!items?.length) return null

    return (
        <motion.div variants={itemVariants}>
            <h3 className="mb-5 text-lg font-semibold text-white">Liên hệ</h3>

            <ul className="space-y-4">
                {items.map((item, index) => {
                    const lower = `${item.title || ""} ${item.value || ""} ${item.url || ""}`.toLowerCase()

                    const Icon =
                        lower.includes("mail") || lower.includes("@")
                            ? Mail
                            : lower.includes("phone") || lower.includes("hotline") || lower.includes("093") || lower.includes("09")
                                ? Phone
                                : MapPin

                    return (
                        <li key={item.id ?? index} className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5">
                                <Icon className="h-4 w-4 text-white/70" />
                            </div>

                            <div className="min-w-0 text-[15px] leading-6 text-white/70 transition-colors group-hover:text-white [&_*]:!text-white/70 [&_*]:!text-[15px] [&_*]:leading-6 [&_p]:m-0 group-hover:[&_*]:!text-white">
                                {item.url || item.value ? (
                                    <Post data={item.value || item.url || item.title || ""} />
                                ) : (
                                    <span>{item.title}</span>
                                )}
                            </div>
                        </li>
                    )
                })}
            </ul>
        </motion.div>
    )
}

function BrandRow({ items }: { items: IFooterItem[] }) {
    if (!items?.length) return null

    return (
        <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:justify-between"
        >
            {items.map((item) => (
                <div key={item.id} className="flex items-center justify-center">
                    {item.url ? (
                        <a
                            href={item.url}
                            target={safeLinkTarget(item.url)}
                            rel={safeLinkTarget(item.url) === "_blank" ? "noopener noreferrer" : undefined}
                            className="opacity-90 transition hover:opacity-100"
                        >
                            {item.icon ? (
                                <img
                                    src={item.icon || "/placeholder.svg"}
                                    alt={item.title || "Brand"}
                                    className="h-8 w-auto max-w-[180px] object-contain"
                                />
                            ) : (
                                <span className="text-xl font-semibold text-white">{item.title}</span>
                            )}
                        </a>
                    ) : item.icon ? (
                        <img
                            src={item.icon || "/placeholder.svg"}
                            alt={item.title || "Brand"}
                            className="h-8 w-auto max-w-[180px] object-contain opacity-90"
                        />
                    ) : (
                        <span className="text-xl font-semibold text-white">{item.title}</span>
                    )}
                </div>
            ))}
        </motion.div>
    )
}

function MapBlock({ mapHtml }: { mapHtml: string }) {
    const isSafeEmbed = mapHtml.includes("<iframe") && mapHtml.includes("google.com/maps")

    if (isSafeEmbed) {
        return (
            <motion.div variants={itemVariants} className="mt-8">
                <div
                    className="aspect-video overflow-hidden rounded-2xl border border-white/10"
                    dangerouslySetInnerHTML={{ __html: mapHtml }}
                />
            </motion.div>
        )
    }

    return null
}

export function Footer() {
    const { data: footerData } = useGetFooter()

    if (!footerData?.data) return null

    const {
        brand = [],
        social = [],
        links = [],
        contact = [],
        features = [],
        map,
        blogsPolicy = [],
    } = footerData.data

    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t border-white/10 bg-black text-white">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 gap-10 lg:grid-cols-12"
                >
                    <div className="lg:col-span-7">
                        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-3">
                            <LinkList title="Thông tin" items={links} />
                            <LinkList title="Chính sách" items={features} withCheck />
                            <ContactBlock items={contact} />
                        </div>

                        {!!blogsPolicy.length && (
                            <div className="mt-10">
                                <LinkList title="Hỗ trợ thêm" items={blogsPolicy.slice(0, 6)} />
                            </div>
                        )}

                        {/* {!!brand.length && (
                            <div className="mt-12">
                                <BrandRow items={brand} />
                            </div>
                        )} */}
                        <img
                            src="/images/logo.png"
                            alt="logo"
                            width={190}
                            height={48}
                            className="h-18 w-auto xl:h-20"
                        />
                    </div>

                    <div className="lg:col-span-5 lg:pl-10">
                        <motion.div
                            variants={itemVariants}
                            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
                        >
                            <div className="mb-6 flex items-center gap-2 text-sm text-white/80">
                                <Globe className="h-4 w-4" />
                                <span>United States / English</span>
                            </div>

                            <h3 className="max-w-[320px] text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
                                Get an Exclusive 20% Off Your First Purchase
                            </h3>

                            <form onSubmit={(e) => e.preventDefault()} className="mt-8">
                                <div className="flex h-16 items-center overflow-hidden rounded-full border border-white/20 bg-transparent">
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="h-full flex-1 bg-transparent px-6 text-base text-white placeholder:text-white/45 focus:outline-none"
                                    />
                                    <button
                                        type="submit"
                                        aria-label="Subscribe"
                                        className="mr-2 flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition hover:scale-105"
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </button>
                                </div>
                            </form>

                            <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-white/65">
                                <input
                                    type="checkbox"
                                    className="mt-1 h-4 w-4 rounded border-white/30 bg-transparent accent-white"
                                />
                                <span>
                                    I agree to the{" "}
                                    <span className="underline underline-offset-2">Terms of Use</span>{" "}
                                    and{" "}
                                    <span className="underline underline-offset-2">Privacy Policy</span>.
                                </span>
                            </label>

                            {!!social.length && (
                                <div className="mt-8">
                                    <SocialBlock items={social} />
                                </div>
                            )}

                            {map && <MapBlock mapHtml={map} />}
                        </motion.div>
                    </div>
                </motion.div>

                <div className="my-10 h-px w-full bg-white/10" />

                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <p className="text-sm text-white/55">
                        © {currentYear} - Bản quyền thuộc về smartconnection.com.vn
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/55">
                        <a href="#" className="transition hover:text-white">
                            About Us
                        </a>
                        <a href="#" className="transition hover:text-white">
                            Shipping Policy
                        </a>
                        <a href="#" className="transition hover:text-white">
                            Refund Policy
                        </a>
                        <a href="#" className="transition hover:text-white">
                            Privacy Notice
                        </a>
                        <a href="#" className="transition hover:text-white">
                            Terms of Service
                        </a>
                        <a href="#" className="transition hover:text-white">
                            Cookie Notice
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer