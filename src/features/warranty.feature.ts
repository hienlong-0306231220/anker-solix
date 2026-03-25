import { getWarrantyService } from "@/services/warranty.service";
import { useMutation } from "@tanstack/react-query";
import { ICheckWarrantyPayload, IResponseCheckWarranty } from "@/interfaces/model/ICheckWarranty.interface";

export const warrantyKey = {
    all: ["warranty"] as const,
    check: (serialNumber: string) => [...warrantyKey.all, "check", serialNumber] as const,
};

export const useCheckWarranty = () => {
    return useMutation<IResponseCheckWarranty, Error, ICheckWarrantyPayload>({
        mutationFn: getWarrantyService,
    });
};
