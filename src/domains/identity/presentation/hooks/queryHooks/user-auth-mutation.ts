import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { loginUserType, registerUserType, userResponse } from "../../../domain/types/user.types";
import { authApi } from "../../features/auth.api";
import { authKeys } from "../../query-keys/auth.key";
import { toast } from "@/components/ui/toast";
import { authResponse } from "../../types/auth.types";

type AuthAxiosError = AxiosError<{ message: string }>;

function getErrorMessage(error: unknown): string {
    if (error instanceof AxiosError && error.response?.data?.message) {
        return error.response.data.message; 
    }
    return "Something went wrong. Please try again.";
}

export function useLoginUser() {
    const queryClient = useQueryClient();
    return useMutation<authResponse<userResponse>, AuthAxiosError, loginUserType>({
        mutationFn: async(credentials: loginUserType) => await authApi.login(credentials),
        onSuccess: (response:authResponse<userResponse>) => {
            queryClient.clear();
            toast.add({ title: response.message });
        },
        onError: (error:AuthAxiosError) => {
            toast.add({ title: getErrorMessage(error) });
        },
    });
}

export function useRegisterUser() {
    const queryClient = useQueryClient();
    return useMutation<authResponse<userResponse>, AuthAxiosError, registerUserType>({
        mutationFn: async(credentials: registerUserType) => await authApi.register(credentials),
        onSuccess: (response:authResponse<userResponse>) => {
            queryClient.clear();
            toast.add({ title: response.message });
        },
        onError: (error:AuthAxiosError) => {
            toast.add({ title: getErrorMessage(error) });
        },
    });
}   