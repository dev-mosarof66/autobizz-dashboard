/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';
import axios from "axios";
import { ParamsType } from "@/constants/constants";



export const getAuthToken = async () => {


    const res = await axios.post(`${process.env.BACKEND_URL!}/getAuthorize`, {
        "tokenType": "frontEndTest"
    }, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
    return res.data;

}

export async function getSalesData(token: string, params = {} as ParamsType) {
    try {
        const response = await axios.get(`${process.env.BACKEND_URL!}/sales`, {
            headers: {
                'Content-Type': 'application/json',
                "X-AUTOBIZZ-TOKEN": token,
            },
            params: params
        });

        return response.data;
    } catch (error: any) {
        console.error("Error fetching sales data:", error.response.message);
    }
}

export const filterSalesData = async (token: string, filters = {} as ParamsType) => {
    const salesData = await getSalesData(token, filters);
    return salesData;
}

export const sortSalesData = async (token: string, params: ParamsType) => {
    const res = await getSalesData(token, params);
    return res;
}
export const getPagination = async (token: string, params: ParamsType) => {
    const res = await getSalesData(token, params);
    return res;
}

