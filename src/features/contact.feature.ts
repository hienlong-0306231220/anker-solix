import { getContactService, postContactService } from "@/services/contact.service";
import { useMutation, useQuery } from "@tanstack/react-query";
import { IContactResponse } from "@/interfaces/model/IContact.interface";

export const contactKey = {
    all: ["contact"] as const,
    list: () => [...contactKey.all, "list"] as const,
}

export const useContact = () => {
    return useMutation({
        mutationFn: postContactService
    });
}

export const useGetContact = () => {
    return useQuery<IContactResponse>({
        queryKey: contactKey.list(),
        queryFn: () => getContactService(),
    });
}