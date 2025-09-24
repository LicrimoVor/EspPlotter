import { FC } from 'react';
import { Route, Routes } from 'react-router-dom';

import { routeConfig } from '@/shared/route/route';

/** Роутер */
export const Router: FC = () => {
    return (
        <Routes>
            {Object.keys(routeConfig).map((key) => (
                <Route
                    path={routeConfig[key as keyof typeof routeConfig].path}
                    element={routeConfig[key as keyof typeof routeConfig].element}
                    key={routeConfig[key as keyof typeof routeConfig].path}
                />
            ))}
        </Routes>
    );
};
