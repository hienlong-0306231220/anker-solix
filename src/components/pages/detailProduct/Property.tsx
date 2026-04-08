import { useGetProperty } from "@/features/properties.feature";
import { getValidData } from "@/lib/common.until";
import { FileQuestion } from "lucide-react";
import { useParams } from "react-router-dom";

export default function Properties() {
  const { slug = "" } = useParams<{ slug: string }>();

  const { data } = useGetProperty(slug);
  const validData = getValidData(data);

  if (!validData || !validData.properties || validData.properties.length === 0) {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-12">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="rounded-full bg-primary/10 p-4 mb-4">
            <FileQuestion className="h-12 w-12 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-text_primary mb-2">
            Đang cập nhật...
          </h3>
          <p className="text-sm text-text_primary max-w-sm">
            Thông số kỹ thuật cho sản phẩm này hiện chưa được cập nhật. Vui lòng quay lại sau.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <table className="w-full">
        <tbody className="divide-y divide-slate-100">
          {validData?.properties?.map((spec, idx) => (
            <tr
              key={idx}
              className={idx % 2 === 0 ? "bg-slate-50/60" : "bg-white"}
            >
              <td className="w-1/3 px-6 py-4 align-top text-sm font-semibold text-slate-500">
                {spec.title}
              </td>
              <td className="px-6 py-4 text-sm leading-6 text-slate-900">
                {spec.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
