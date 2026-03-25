import { Link } from "react-router-dom";
import SidebarWidget from "@/components/pages/news/SidebarWidget";
import { useBlogCategories } from "@/features/blog.feature";

export default function NewsCateList() {
  const { data: categories } = useBlogCategories();

  return (
    <SidebarWidget title="CHUYÊN MỤC">
      <ul className="flex flex-col gap-2">
        {categories?.data?.map((cat) => (
          <li
            key={cat.id}
            className="pb-2 last:border-0 hover:pl-2 transition-[padding,color] duration-300"
          >
            <Link
              to={cat.url}
              className="flex justify-between items-center text-lg font-medium text-[#333] hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span>{cat.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </SidebarWidget>
  );
}
