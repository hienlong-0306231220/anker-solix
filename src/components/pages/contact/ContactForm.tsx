'use client'

import React, { memo } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, Phone, MapPin, Globe, CreditCard } from 'lucide-react'
import { toast } from 'sonner'
import ContactMap from "@/components/pages/contact/ContactMap"
import { contactSchema } from '@/schema'
import { useContact, useGetContact } from '@/features/contact.feature'
import { brand } from '@/constants/values.constant'
import Post from '@/components/common/Post'
import { IContact } from '@/interfaces/model/IContact.interface'

type ContactFormValues = z.infer<typeof contactSchema>

// Static Contact Info Component
const ContactInfo = memo(function ContactInfo({ data }: { data?: IContact }) {
    if (!data) return null;

    return (
        <div className="space-y-10">
            {/* Address & Hours */}
            <div>
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <MapPin className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-text_primary">Địa Chỉ</h3>
                </div>
                <div className="ml-4">
                    <Post data={data.address} />
                </div>
            </div>

            {/* Phone */}
            <div>
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Phone className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-text_primary">Liên Hệ</h3>
                </div>
                <div className="ml-4">
                    <Post data={data.contactInfo} />
                </div>
            </div>

            {/* Email */}
            <div>
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Mail className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-text_primary">Email</h3>
                </div>
                <p className="text-muted-foreground ml-4 break-words font-medium">
                    {data.mail}
                </p>
            </div>

            {/* payment */}
            <div>
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <CreditCard className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-text_primary">Thanh Toán</h3>
                </div>
                <div className="ml-4">
                    <Post data={data.payment} />
                </div>
            </div>

            {/* Website */}
            <div>
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Globe className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-text_primary">Website</h3>
                </div>
                <a
                    href={data.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground ml-4 break-words font-medium hover:text-primary transition-colors"
                >
                    {data.website}
                </a>
            </div>
        </div>
    )
})

const ContactPage = memo(function ContactPage() {
    const { mutate: sendContact, isPending: isSubmitting } = useContact()
    const { data: contactData } = useGetContact()
    const contact = contactData?.data;

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
        reset,
    } = useForm<ContactFormValues>({
        mode: "onChange",
        resolver: zodResolver(contactSchema),
        defaultValues: { name: '', phone: '', email: '', message: '' },
    })

    const onSubmit = (values: ContactFormValues) => {
        sendContact({
            ...values,
            content: values.message,
            brand: brand
        }, {
            onSuccess: () => {
                toast.success("Đã gửi liên hệ thành công!", {
                    description: "Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.",
                });
                reset()
            },
            onError: () => {
                toast.error("Gửi liên hệ không thành công", {
                    description: "Có lỗi xảy ra khi gửi thông tin. Vui lòng kiểm tra kết nối và thử lại sau.",
                });
            }
        })
    }

    return (
        <div className="min-h-screen bg-white">
            <section className="py-10 md:py-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className='mb-10'>
                        <h2 className="text-4xl font-bold text-text_primary mb-2 text-balance">
                            {contact?.title || 'Liên hệ Smart Connection - Ecoflow'}
                        </h2>
                        <div className="text-text_primary mb-12 text-lg">
                            {contact?.description ? (
                                <p>{contact.description}</p>
                            ) : (
                                <p>Nếu Quý khách có bất kỳ khó khăn nào trong việc mua hàng hoặc thắc mắc về kỹ thuật hãy liên hệ ngay. Chúng tôi rất sẵn sàng hỗ trợ Quý khách trong suốt quá trình mua và sử dụng sản phẩm trên Smart HomeKit. Quý khách có thể điền thông tin liên hệ phía dưới đây, hoặc liên hệ với chúng tôi qua các thông tin ở bên phải.</p>
                            )}
                        </div>
                    </div>
                    {/* Main Content Grid 4/8 Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
                        {/* Left Column - Form (8 columns) */}
                        <div className="md:col-span-8">
                            <div>
                                <h3 className="text-2xl font-bold text-text_primary mb-3 text-balance">Thông tin công ty</h3>
                                <div className="mb-8">
                                    {contact?.companyInfo && <Post data={contact.companyInfo} />}
                                </div>

                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                                    {/* Name Field */}
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-3">
                                            Họ và Tên
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            {...register("name")}
                                            autoComplete="name"
                                            placeholder="Nhập họ và tên"
                                            aria-invalid={!!errors.name}
                                            className="w-full px-0 py-3 border-b-2 border-border bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus-visible:ring-0 transition-colors duration-200"
                                        />
                                        {errors.name?.message && (
                                            <p className="text-sm text-red-500 mt-2">{errors.name.message}</p>
                                        )}
                                    </div>

                                    {/* Phone and Email Row */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-3">
                                                Số Điện Thoại
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                {...register("phone")}
                                                autoComplete="tel"
                                                placeholder="Nhập số điện thoại"
                                                aria-invalid={!!errors.phone}
                                                className="w-full px-0 py-3 border-b-2 border-border bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus-visible:ring-0 transition-colors duration-200"
                                            />
                                            {errors.phone?.message && (
                                                <p className="text-sm text-red-500 mt-2">{errors.phone.message}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-3">
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                {...register("email")}
                                                autoComplete="email"
                                                placeholder="Nhập email"
                                                aria-invalid={!!errors.email}
                                                className="w-full px-0 py-3 border-b-2 border-border bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus-visible:ring-0 transition-colors duration-200"
                                            />
                                            {errors.email?.message && (
                                                <p className="text-sm text-red-500 mt-2">{errors.email.message}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Message Field */}
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-3">
                                            Nội Dung Tin Nhắn
                                        </label>
                                        <textarea
                                            id="message"
                                            {...register("message")}
                                            placeholder="Nhập nội dung tin nhắn..."
                                            rows={6}
                                            aria-invalid={!!errors.message}
                                            className="w-full px-0 py-3 border-b-2 border-border bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus-visible:ring-0 transition-colors duration-200 resize-y"
                                        />
                                        {errors.message?.message && (
                                            <p className="text-sm text-red-500 mt-2">{errors.message.message}</p>
                                        )}
                                    </div>

                                    {/* Submit Button */}
                                    <div className="pt-4">
                                        <button
                                            type="submit"
                                            disabled={!isValid || isSubmitting}
                                            className="inline-flex rounded-md items-center gap-2 bg-primary border border-primary text-white font-semibold py-4 px-8 hover:bg-white hover:text-primary transition-colors duration-200 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                                        >
                                            {isSubmitting ? 'Đang gửi...' : 'Gửi Tin Nhắn'}
                                            {!isSubmitting && <span>→</span>}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Right Column - Contact Info (4 columns) */}
                        <div className="md:col-span-4">
                            <ContactInfo data={contact} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Google Map Section */}
            <ContactMap />
        </div>
    )
})

export default ContactPage

