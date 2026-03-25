import Post from "@/components/common/Post";
import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";

export default function PostProduct({ data }: { data: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [shouldShowToggle, setShouldShowToggle] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      const contentHeight = contentRef.current.scrollHeight;
      setShouldShowToggle(contentHeight > 150);
    }
  }, [data]);

  return (
    <div className="space-y-2 bg-primary/5 p-3 rounded-lg">
      <div
        ref={contentRef}
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? "max-h-none" : "max-h-[150px]"
          }`}
      >
        <Post data={data} />
      </div>

      {shouldShowToggle && (
        <div className="flex justify-center">
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-blue-600   hover:text-blue-800 bg-transparent font-medium text-sm hover:bg-transparent transition-colors"
          >
            {isExpanded ? "Ẩn bớt" : "Xem thêm"}
          </Button>
        </div>
      )}
    </div>
  );
}
