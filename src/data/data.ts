import { axiosInstance } from "./axiosConfig"

export const getStockData = async(rics: string, fields?: string) => {
    return await axiosInstance.get(`/quotes`, { 
        params: { 
            rics,
            ...(fields && { fields })
        }
    })
}