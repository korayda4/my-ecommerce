"use client";

import { NextIntlClientProvider } from "next-intl";
import { Provider } from "react-redux";
import { store } from "../store";
import React from "react";

interface Props {
    children: React.ReactNode;
    locale: string;
    messages: Record<string, string>;
}

export default function ClientProviders({ children, locale, messages }: Props) {
    if (!locale) {
        throw new Error("ClientProviders: `locale` prop must be provided!");
    }

    return (
        <Provider store={store}>
            <NextIntlClientProvider locale={locale} messages={messages}>
                {children}
            </NextIntlClientProvider>
        </Provider>
    );
}
