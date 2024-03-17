"use server"

import { cookies } from "next/headers";
import { Route_Customers } from "../constants";

export const GetCookie = async (key: string) => {
    return cookies().has(key) ? JSON.parse(cookies().get(key)?.value || "{}") : {};
}

export const SetCookie = async (key: string, value: string) => {
    cookies().set({
        name: key,
        value: value,
        path: Route_Customers,
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 60
    });
}

export const DeleteAllCookies = async () => {
    cookies().getAll().forEach(cookie => cookies().delete({
        name: cookie.name,
        path: Route_Customers,
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 60
    }));
}

export const DeleteCookie = async (key: string) => {
    cookies().delete({
        name: key,
        path: Route_Customers,
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 60
    });
}