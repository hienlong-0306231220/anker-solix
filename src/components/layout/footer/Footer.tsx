"use client"

import { IFooterItem } from "@/interfaces/model/IFooter.interface"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { useGetFooter } from "@/features/footer.feature"
import Post from "@/components/common/Post"
import { Link } from "react-router-dom"




const safeLinkTarget = (url: string): "_blank" | "_self" => {
    if (!url) return "_self"
    if (url.startsWith("http") || url.startsWith("//")) {
        return "_blank"
    }
    return "_self"
}

// Animation variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,

        },
    },
}

// Sub-components
function BrandBlock({ items, socialItems }: { items: IFooterItem[]; socialItems?: IFooterItem[] }) {

    return (
        <motion.div variants={itemVariants} className="space-y-6 flex flex-col items-center">
            <div className="flex flex-col items-center w-full space-y-4">
                {items.map((item) => (
                    <div key={item.id} className="flex flex-col items-center w-full">
                        {item.icon ? (
                            <a
                                href={item.url || "#"}
                                className="inline-block focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded mb-2"
                            >
                                <img src={item.icon || "/placeholder.svg"} alt={item.title || "Logo"} className="h-24 w-auto object-contain" />
                            </a>
                        ) : item.url ? (
                            <a
                                href={item.url}
                                className="text-3xl font-bold bg-gradient-to-r from-[#00A870] to-[#2563EB] bg-clip-text text-transparent hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary rounded py-1"
                            >
                                {item.title}
                            </a>
                        ) : (
                            <span className="text-3xl font-bold bg-gradient-to-r from-[#00A870] to-[#2563EB] bg-clip-text text-transparent py-1">
                                {item.title}
                            </span>
                        )}
                        {item.value && (
                            <div className="w-full flex justify-center !mt-2 min-w-0">
                                <div className="text-center text-sm sm:text-base break-words max-w-full text-text_primary">
                                    <Post data={item.value} />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {socialItems && socialItems.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {socialItems.map((social) => (
                        <motion.a
                            key={social.id}
                            href={social.url || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.title}
                            whileHover={{ y: -2 }}
                            transition={{ duration: 0.25 }}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-text_primary hover:bg-[#3a85c9] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#3a85c9] focus:ring-offset-2"
                        >
                            {social.icon ? (
                                <img src={social.icon || "/placeholder.svg"} alt="" className="h-5 w-5 object-contain" />
                            ) : (
                                <span className="text-sm font-medium">{social.title.charAt(0).toUpperCase()}</span>
                            )}
                        </motion.a>
                    ))}
                </div>
            )}
        </motion.div>
    )
}

function LinksBlock({ items, title = "Hỗ Trợ" }: { items: IFooterItem[]; title?: string }) {

    return (
        <motion.div variants={itemVariants}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-800">{title}</h3>
            <ul className="space-y-2.5">
                {items.map((item) => (
                    <li key={item.id}>
                        {item.url ? (
                            <motion.a
                                href={item.url}
                                target={safeLinkTarget(item.url)}
                                rel={safeLinkTarget(item.url) === "_blank" ? "noopener noreferrer" : undefined}
                                whileHover={{ x: 2 }}
                                transition={{ duration: 0.25 }}
                                className="text-sm text-text_primary hover:text-[#3a85c9] transition-colors focus:outline-none focus:ring-2 focus:ring-[#3a85c9] rounded" //line-clamp-2
                            >
                                {item.title}
                            </motion.a>
                        ) : (
                            <span className="text-sm text-text_primary">{item.title}</span> // line-clamp-2
                        )}
                    </li>
                ))}
            </ul>
        </motion.div>
    )
}

function ContactBlock({ items }: { items: IFooterItem[] }) {

    return (
        <motion.div variants={itemVariants}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-800">Liên hệ</h3>
            <ul className="space-y-3">
                {items.map((item) => (
                    <li key={item.id} className="text-sm flex gap-2">
                        <span className="font-medium text-slate-700 shrink-0">{item.title}:</span>{" "}
                        {item.url || item.value ? (
                            <div className="text-text_primary [&_*]:!text-sm [&_p]:!mb-0 [&_p]:!mt-0 [&_a]:text-text_primary [&_a]:hover:text-[#3a85c9] [&_a]:transition-colors">
                                <Post data={item.value || item.url || ""} />
                            </div>
                        ) : (
                            <span className="text-text_primary"></span>
                        )}
                    </li>
                ))}
            </ul>
        </motion.div>
    )
}

function FeaturesBlock({ items }: { items: IFooterItem[] }) {

    return (
        <motion.div variants={itemVariants}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text_primary">Chính sách</h3>
            <ul className="space-y-2.5">
                {items.map((item) => (
                    <Link to={item.url ?? '#'} key={item.id} className="flex items-center gap-2">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#3a85c9]" />
                        <div>
                            <span className="text-sm text-text_primary">{item.title}</span>
                        </div>
                    </Link>
                ))}
            </ul>
        </motion.div>
    )
}

function BlogsPolicyBlock({ items }: { items: IFooterItem[] }) {
    const displayItems = items.slice(0, 4)

    return (
        <motion.div variants={itemVariants}>
            <h3 className="mb-4 text-md uppercase tracking-wider text-text_primary font-bold">Chính sách</h3>
            <ul className="space-y-2.5">
                {displayItems.map((item) => (
                    <li key={item.id}>
                        <motion.a
                            href={`/chinh-sach/${item.url}`}
                            whileHover={{ x: 2 }}
                            transition={{ duration: 0.25 }}
                            className="group block focus:outline-none focus:ring-2 focus:ring-primary rounded text-sm text-text_primary hover:text-primary transition-colors"
                        >{item.title}
                        </motion.a>
                    </li>
                ))}
            </ul>

        </motion.div>
    )
}

function MapBlock({ mapHtml }: { mapHtml: string }) {
    // Check if it's a safe iframe embed
    const isSafeEmbed = mapHtml.includes("<iframe") && mapHtml.includes("google.com/maps")

    if (isSafeEmbed) {
        return (
            <motion.div variants={itemVariants} className="lg:col-span-2">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text_primary">Bản đồ</h3>
                <div
                    className="aspect-video w-full overflow-hidden rounded-lg border border-slate-200"
                    dangerouslySetInnerHTML={{ __html: mapHtml }}
                />
            </motion.div>
        )
    }

    // Fallback to a link button
    return (
        <motion.div variants={itemVariants}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text_primary">Bản đồ</h3>
            <motion.a
                href={mapHtml}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                transition={{ duration: 0.25 }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#3a85c9] px-4 py-2 text-sm font-medium text-white hover:bg-[#3a85c9]/90 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3a85c9] focus:ring-offset-2"
            >
                Xem bản đồ
            </motion.a>
        </motion.div>
    )
}

// Main Footer Component
export function Footer() {
    // Call API hook
    const { data: footerData } = useGetFooter()

    // Extract data from response
    // const data = footerData?.data || {}

    // If data is undefined, we default to undefined properties during destructuring logic below if we didn't use destructuring.
    // But since we are destructuring, we need a valid object.

    if (!footerData?.data) {
        return null;
    }

    const { brand, social, links, contact, features, map, blogsPolicy } = footerData.data
    // const { brand, social, links, contact, features, map, blogsPolicy } = data

    const hasBrand = brand && brand.length > 0
    const hasSocial = social && social.length > 0
    const hasLinks = links && links.length > 0
    const hasContact = contact && contact.length > 0
    const hasFeatures = features && features.length > 0
    const hasMap = !!map
    const hasBlogsPolicy = blogsPolicy && blogsPolicy.length > 0

    const currentYear = new Date().getFullYear()

    return (
        <footer className="relative border-t border-slate-200 bg-gradient-to-b from-white to-slate-50/50">
            {/* Top accent line */}
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#3a85c9]/30 to-transparent" />

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                {/* Top content zone */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6"
                >
                    {hasBrand && <BrandBlock items={brand} socialItems={hasSocial ? social : undefined} />}

                    {hasFeatures && <FeaturesBlock items={features} />}

                    {hasLinks && <LinksBlock items={links} />}

                    {hasContact && <ContactBlock items={contact} />}

                    {hasBlogsPolicy && <BlogsPolicyBlock items={blogsPolicy} />}

                    {hasMap && <MapBlock mapHtml={map} />}
                </motion.div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-slate-200 bg-gray-100/80">
                <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-center justify-center text-center">
                        {/* <p className="text-sm mb-2 text-text-primary">EcoFlow - Năng lượng sạch, Tương lai xanh</p> */}
                        <p className="text-sm text-text-primary">© {currentYear}-Bản quyền thuộc về smartconnection.com.vn</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
