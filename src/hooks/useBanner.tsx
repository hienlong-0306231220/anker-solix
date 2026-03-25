import { useStateStore } from "@/stores/useState";
import { IAdvertise } from "@/interfaces/model/IAdvertise.interface";

export const useBanner = (
  bannerKey: string,
  index?: number
): IAdvertise[] | IAdvertise | null => {
  const { banner } = useStateStore();

  if (!banner) return null;

  const advertises = banner[bannerKey]?.advertises;

  if (!advertises) return null;

  // Nếu không chỉ định index, trả về toàn bộ array
  if (index === undefined) {
    return advertises;
  }

  // Nếu chỉ định index, trả về item tại index đó
  return advertises[index] || null;
};
