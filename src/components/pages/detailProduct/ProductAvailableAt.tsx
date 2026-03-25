"use client"

import * as React from "react"
import { MapPin, Phone, Store, ChevronRight, ChevronLeft, ChevronDown } from "lucide-react"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"
import { useGetProductLocation } from "@/features/product.feature"
import type { ILocation, IShowroom } from "@/interfaces/model/IProduct.interface"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"

interface ProductAvailableAtProps {
    slug: string
}

/** =========================
 *  Memo: ShowroomCarousel
 *  ========================= */
interface ShowroomCarouselProps {
    showrooms: IShowroom[]
}

const ShowroomCarousel = React.memo(function ShowroomCarousel({
    showrooms,
}: ShowroomCarouselProps) {
    const total = showrooms.length

    if (total === 0) {
        return (
            <div className="py-12 flex flex-col items-center justify-center text-center text-gray-500 bg-white rounded-lg border border-gray-100 border-dashed">
                <Store className="h-10 w-10 mb-2 text-gray-300" />
                <p>Không tìm thấy cửa hàng nào trong khu vực này.</p>
            </div>
        )
    }

    return (
        <div className="relative group/swiper">
            <Swiper
                modules={[Navigation]}
                spaceBetween={12}
                slidesPerView={1}
                navigation={{
                    nextEl: ".swiper-button-next-custom",
                    prevEl: ".swiper-button-prev-custom",
                }}
                breakpoints={{
                    768: { slidesPerView: 2 },
                }}
                className="!pb-1"
            >
                {showrooms.map((branch) => (
                    <SwiperSlide key={branch.id} className="!h-auto !flex">
                        <Card className="flex w-full h-full flex-col justify-between border-none bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
                            <div className="mb-3 flex-1 uppercase">
                                <p className="text-sm font-bold text-text_primary">
                                    {branch.name}
                                </p>
                                <p className="text-sm font-small leading-relaxed text-text_primary">
                                    {branch.address}
                                </p>
                            </div>

                            <div className="mt-auto flex items-center gap-3">
                                {branch.phone ? (
                                    <a
                                        href={`tel:${branch.phone}`}
                                        className="group flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                                    >
                                        <Phone className="h-4 w-4" />
                                        <span>{branch.phone}</span>
                                    </a>
                                ) : (
                                    <span className="flex items-center gap-2 rounded-full bg-gray-50 px-3 py-1.5 text-sm font-semibold text-gray-500 cursor-not-allowed">
                                        <Phone className="h-4 w-4" />
                                        <span>Đang cập nhật</span>
                                    </span>
                                )}

                                <a
                                    href={branch.map_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 text-sm font-medium text-text_primary transition-colors hover:bg-gray-50 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2"
                                >
                                    <MapPin className="h-4 w-4" />
                                    <span>Bản đồ</span>
                                </a>
                            </div>
                        </Card>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom Navigation Buttons */}
            {total > 1 && (
                <>
                    <button
                        className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 
              flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md border border-gray-100
              text-gray-600 hover:text-primary transition-all opacity-100 md:opacity-0 md:group-hover/swiper:opacity-100 disabled:!opacity-0 disabled:!invisible"
                        aria-label="Previous"
                        type="button"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    <button
                        className="swiper-button-next-custom absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-10 
              flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md border border-gray-100
              text-gray-600 hover:text-primary transition-all opacity-100 md:opacity-0 md:group-hover/swiper:opacity-100 disabled:!opacity-0 disabled:!invisible"
                        aria-label="Next"
                        type="button"
                    >
                        <ChevronRight size={18} />
                    </button>
                </>
            )}
        </div>
    )
})

/** =========================
 *  ProductAvailableAt
 *  ========================= */
const ProductAvailableAt = React.memo(function ProductAvailableAt({
    slug,
}: ProductAvailableAtProps) {
    // State for filters
    const [selectedCitySlug, setSelectedCitySlug] = React.useState<string | "all">("all")
    const [selectedDistrictSlug, setSelectedDistrictSlug] = React.useState<string | "all">("all")

    // ✅ cache full locations to keep dropdown city always complete
    const [allLocations, setAllLocations] = React.useState<ILocation[]>([])

    // Fetch data from API (server-side filter by city)
    const locationParam = selectedCitySlug === "all" ? undefined : selectedCitySlug
    const { data: locationData, isLoading } = useGetProductLocation(slug, locationParam)

    // Raw API data
    const locationsFromApi = React.useMemo(() => locationData?.data?.locations || [], [locationData?.data?.locations])
    const showrooms = React.useMemo(() => (locationData?.data?.showrooms || []) as IShowroom[], [locationData?.data?.showrooms])

    // ✅ cache full city list when we're in "all"
    React.useEffect(() => {
        if (selectedCitySlug === "all" && locationsFromApi.length) {
            setAllLocations(locationsFromApi)
        }
    }, [selectedCitySlug, locationsFromApi])

    // ✅ reset when slug changes
    React.useEffect(() => {
        setAllLocations([])
        setSelectedCitySlug("all")
        setSelectedDistrictSlug("all")
    }, [slug])

    // ✅ City options: use cached full list (if exists)
    const cityOptions = allLocations.length ? allLocations : locationsFromApi

    // ✅ District options: prefer locationsFromApi (filtered response often has full district)
    const districts = React.useMemo(() => {
        if (selectedCitySlug === "all") return []

        const cityFromApi = locationsFromApi.find((loc) => loc.slug === selectedCitySlug)
        if (cityFromApi?.district?.length) return cityFromApi.district

        const cityFromCache = cityOptions.find((loc) => loc.slug === selectedCitySlug)
        return cityFromCache?.district || []
    }, [selectedCitySlug, locationsFromApi, cityOptions])

    // Handlers
    const handleCityChange = React.useCallback((value: string) => {
        setSelectedCitySlug(value)
        setSelectedDistrictSlug("all")
    }, [])

    const handleDistrictChange = React.useCallback((value: string) => {
        setSelectedDistrictSlug(value)
    }, [])

    // Filter showrooms locally by district
    const filteredShowrooms = React.useMemo<IShowroom[]>(() => {
        if (selectedDistrictSlug === "all") return showrooms

        const selectedDistrictObj = districts.find((d) => d.slug === selectedDistrictSlug)
        if (!selectedDistrictObj) return showrooms

        return showrooms.filter((s) => s.location.district === selectedDistrictObj.name)
    }, [showrooms, selectedDistrictSlug, districts])

    const totalShowrooms = filteredShowrooms.length

    // ✅ Early return: không render gì nếu đang loading
    if (isLoading) {
        return (
            <div className="w-full rounded-xl bg-primary/5 p-6">
                <div className="mb-6 flex flex-col gap-4">
                    <div className="space-y-1">
                        <Skeleton className="h-7 w-48 bg-gray-200/50" />
                        <Skeleton className="mt-2 h-5 w-32 bg-gray-200/50" />
                    </div>
                    <div className="flex w-full flex-col gap-3 md:flex-row">
                        <Skeleton className="h-10 w-full rounded-md bg-white md:w-[200px]" />
                        <Skeleton className="h-10 w-full rounded-md bg-white md:w-[200px]" />
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {[1, 2].map((i) => (
                        <div key={i} className="flex h-[130px] flex-col justify-between rounded-xl bg-white p-4 shadow-sm">
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-3/4 bg-gray-100" />
                                <Skeleton className="h-4 w-1/2 bg-gray-100" />
                            </div>
                            <div className="flex gap-3">
                                <Skeleton className="h-8 w-24 rounded-full bg-blue-50" />
                                <Skeleton className="h-8 w-20 rounded-full bg-gray-100" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    // ✅ Early return: không render component nếu không có chi nhánh nào
    if (showrooms.length === 0) {
        return null
    }

    return (
        <div className="w-full rounded-xl bg-primary/5 p-6">
            <div className="mb-6 flex flex-col gap-4">
                <div className="space-y-1">
                    <h3 className="text-xl font-bold text-gray-900 text-balance">
                        Xem chi nhánh có hàng
                    </h3>
                    <p className="text-md font-medium text-gray-600">
                        Có <span className="text-primary font-bold">{totalShowrooms}</span> cửa hàng có sản phẩm
                    </p>
                </div>

                <div className="flex w-full flex-col gap-3 md:flex-row">
                    <div className="relative w-full md:w-[200px]">
                        <select
                            value={selectedCitySlug}
                            onChange={(e) => handleCityChange(e.target.value)}
                            className={cn(
                                "custom-native-select flex h-10 w-full appearance-none items-center justify-between rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background",
                                "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                                "disabled:cursor-not-allowed disabled:opacity-50",
                                "pr-8 truncate"
                            )}
                        >
                            <option value="all">Tất cả Tỉnh/Thành</option>
                            {cityOptions.map((city) => (
                                <option key={city.id} value={city.slug}>
                                    {city.name}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-2.5 top-3 h-4 w-4 opacity-50 pointer-events-none" />
                    </div>

                    <div className="relative w-full md:w-[200px]">
                        <select
                            value={selectedDistrictSlug}
                            onChange={(e) => handleDistrictChange(e.target.value)}
                            disabled={selectedCitySlug === "all"}
                            className={cn(
                                "custom-native-select flex h-10 w-full appearance-none items-center justify-between rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background",
                                "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                                "disabled:cursor-not-allowed disabled:opacity-50",
                                "pr-8 truncate"
                            )}
                        >
                            <option value="all">Tất cả Quận/Huyện</option>
                            {districts.map((district) => (
                                <option className="w-full" key={district.id} value={district.slug}>
                                    {district.name}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-2.5 top-3 h-4 w-4 opacity-50 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* ✅ Swiper tách riêng để giảm re-render phần nặng */}
            <ShowroomCarousel showrooms={filteredShowrooms} />
        </div>
    )
})

export default ProductAvailableAt
