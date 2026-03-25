import { useParams } from "react-router-dom";
import { useGetMetaPolicy, useGetPolicy, useGetPolicyDetail, useGetPolicySchema } from "@/features/policy.feature";
import PolicyTabs from "./PolicyTabs";
import PolicyDetail from "./PolicyDetail";
import { PolicyDetailSkeleton, PolicyTabsSkeleton } from "./PolicySkeleton";

import SeoMeta from "@/components/common/SeoMeta";
import { useMemo } from "react";
import { getValidData } from "@/lib/common.until";
import { buildSeo } from "@/lib/seo";

export default function PolicyPage() {
    const { slug } = useParams<{ slug: string }>();
    const slugKey = slug ?? "";

    // Fetch list of policies
    const { data: policyListRes, isLoading: isLoadingList } = useGetPolicy();
    const policies = policyListRes?.data || [];

    // Fetch detail if slug exists
    const { data: policyDetailRes, isLoading: isLoadingDetail } = useGetPolicyDetail(slug || "");
    const policyDetail = policyDetailRes?.data;

    // Fetch Meta and Schema
    const { data: metaData } = useGetMetaPolicy(slugKey || "");
    const { data: schemaData } = useGetPolicySchema(slugKey || "");

    const { seo, schema } = useMemo(() => {
        const meta = getValidData(metaData);
        const schemaRaw = getValidData(schemaData);

        const seoConfig = buildSeo({
            meta,
            defaults: {
                title: policyDetail?.title ? `${policyDetail.title} - Smart Connection` : "Chính sách - Smart Connection",
                description: policyDetail?.shortDesc || "Thông tin chính sách",
                image: policyDetail?.picture,
                canonical: typeof window !== "undefined" ? window.location.href : "",
            },
            ogType: "article",
        });

        const schemaConfig = schemaRaw ? schemaRaw.schema : undefined;

        return { seo: seoConfig, schema: schemaConfig };
    }, [metaData, schemaData, policyDetail]);


    return (
        <>
            <SeoMeta {...seo} jsonLd={schema} />

            <div className="container mx-auto px-4 py-8 md:py-12 max-w-5xl">
                {/* Tabs Section */}
                {isLoadingList ? (
                    <PolicyTabsSkeleton />
                ) : (
                    <PolicyTabs policies={policies} activeSlug={slug} />
                )}

                {/* Detail Content Section */}
                {/* Detail Content Section */}
                <div className="mt-6 md:mt-8 bg-white rounded-xl p-3 md:p-10 shadow-sm border border-slate-100 min-h-[400px]">
                    {isLoadingDetail ? (
                        <PolicyDetailSkeleton />
                    ) : policyDetail ? (
                        <PolicyDetail data={policyDetail} />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                            <p>Không tìm thấy nội dung chính sách.</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}