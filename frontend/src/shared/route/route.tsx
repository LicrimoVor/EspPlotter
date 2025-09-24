import { ReactNode } from 'react';

import { MainPage } from '@/page/MainPage';

interface Route {
    path: string;
    element: ReactNode;
}

const enum AppPages {
    MAIN = 'MAIN',

    // NOT_FOUND = 'NOT_FOUND',
}

export const AppRoutes: Record<AppPages, string> = {
    [AppPages.MAIN]: '/*',

    // [AppPages.NOT_FOUND]: '/*',
};

export const routeConfig: Record<AppPages, Route> = {
    [AppPages.MAIN]: {
        path: AppRoutes.MAIN,
        element: <MainPage />,
    },

    // [AppPages.NOT_FOUND]: {
    //     path: AppRoutes.NOT_FOUND,
    //     element: <>Нечего шариться!</>,
    // },
};
