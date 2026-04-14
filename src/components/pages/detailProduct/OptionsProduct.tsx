import { Button } from "@/components/ui/button";
import { IAddCart } from "@/interfaces/model/ICart.interface";
import { IOption } from "@/interfaces/model/IProduct.interface";
import { getOptions } from "@/services/product.service";
import { useMemo } from "react";

export default function OptionsProduct({
  options,
  onOptionChange,
  select,
}: {
  options: IOption[];
  select: IAddCart;
  onOptionChange?: (
    index: number,
    optionId: number,
    valueId: number,
    isChild: boolean,
    newOptionData?: IOption[],
    price?: number,
    name?: string,
  ) => void;
}) {
  const selectedOptions = useMemo(
    () =>
      select.option.reduce<Record<number, number>>((acc, item) => {
        acc[item.optionId] = item.valueId;
        return acc;
      }, {}),
    [select.option],
  );

  const handleSelectValue = async (
    id: number,
    optionId: number,
    index: number,
    price: number,
    name: string,
  ) => {
    if (selectedOptions[optionId] === id) return;

    try {
      const response = await getOptions(select.slug, id);

      if (response.error_code === 200 && response.status) {
        const nextOptions = Array.isArray(response.data) ? response.data : [];

        onOptionChange?.(
          index,
          optionId,
          id,
          false,
          nextOptions.length > 0 ? nextOptions : undefined,
          price,
          name,
        );
        return;
      }
    } catch (error) {
      console.error("Fetch options failed:", error);
    }

    onOptionChange?.(index, optionId, id, false, undefined, price, name);
  };

  return options?.length > 0 ? (
    <section className="w-full space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-text_primary">
            Tùy chọn sản phẩm
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="rounded-lg bg-white ring-1 ring-gray-200">
        <div className="p-4 sm:p-5 space-y-4">
          {/* Options list */}
          {options && options.length > 0 && (
            <div className="space-y-4">
              {options.map((option, idx) => (
                <div
                  key={option.optionId}
                  className="rounded-lg bg-gray-50/60 p-4 ring-1 ring-gray-100"
                >
                  <div className="flex items-start justify-between gap-3">
                    <label className="text-sm font-semibold text-text_primary">
                      {option.optionName}
                    </label>

                    {/* subtle count */}
                    <span className="shrink-0 rounded-full bg-white px-2 py-1 text-xs text-text_primary ring-1 ring-gray-200">
                      {option.values?.length ?? 0} lựa chọn
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {option.values.map((value) => {
                      const isActive = select.option.some(
                        (i) =>
                          i.optionId === option.optionId &&
                          i.valueId === value.id,
                      );
                      return (
                        <Button
                          key={value.id}
                          onClick={
                            value.isChild
                              ? () =>
                                onOptionChange?.(
                                  idx,
                                  option.optionId,
                                  value.id,
                                  value.isChild,
                                  undefined,
                                  value.price,
                                  value.value,
                                )
                              : () =>
                                handleSelectValue(
                                  value.id,
                                  option.optionId,
                                  idx,
                                  value.price,
                                  value.value,
                                )
                          }
                          className={[
                            "group relative inline-flex items-center justify-center gap-1.5",
                            "rounded-xl px-4 py-2.5 text-sm font-medium",
                            "transition-all duration-150",
                            "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
                            isActive
                              ? "bg-primary/10 text-primary ring-2 ring-primary hover:text-white"
                              : "bg-white text-text_primary ring-1 ring-gray-200 hover:bg-gray-50 hover:ring-primary/40 ",
                          ].join(" ")}
                        >
                          <span className="truncate">{value.value}</span>

                          {/* selected dot */}
                          {isActive && (
                            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-white" />
                          )}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  ) : null;
}
