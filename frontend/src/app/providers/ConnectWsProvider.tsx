import { FC, ReactNode, memo, useEffect } from 'react';

import { useGlobalContext } from '@/shared/contex/contex';

interface ConnectWsProviderProps {
    children?: ReactNode;
}

/** Провайдер для подключения к ws-серверу */
export const ConnectWsProvider: FC<ConnectWsProviderProps> = memo((props) => {
    const { children } = props;

    const { dispatch } = useGlobalContext();

    useEffect(() => {
        const client = new WebSocket('ws://192.168.4.1/api/data');
        // const client = new WebSocket('ws://127.0.0.1:8000/ws/sensor');

        dispatch({ type: 'createClient', payload: client });
    }, [dispatch]);

    return <>{children}</>;
});
