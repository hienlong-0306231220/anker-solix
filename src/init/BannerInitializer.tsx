"use client";

import { useGetAdvertises } from "@/features/advertises.feature";
import { getValidData } from "@/lib/common.until";
import { useStateStore } from "@/stores/useState";
import { useEffect } from "react";

export function BannerInitializer() {
  const { setBanner } = useStateStore();
  const { data, isSuccess } = useGetAdvertises();

  useEffect(() => {
    if (isSuccess && data) {
      const validData = getValidData(data);
      if (validData) {
        setBanner(validData);
      }
    }
  }, [data, isSuccess, setBanner]);

  return null;
}
