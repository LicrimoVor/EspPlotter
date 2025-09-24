import { Reducer, createContext, Dispatch, useContext } from 'react';

export interface GlobalState {
    client?: WebSocket;
}

export const GlobalContext = createContext({
    state: {},
    dispatch: (value: Action) => {},
});

type IActionType = 'createClient';

interface Action {
    type: IActionType;
    payload?: any;
}

export const globalReducer: Reducer<GlobalState, Action> = (state, action) => {
    switch (action.type) {
        case 'createClient': {
            console.log('connected');
            return {
                ...state,
                client: action.payload,
                statusMqtt: 'ready',
            };
        }
        default: {
            throw Error('Хз че за актион');
        }
    }
};

export const useGlobalContext = () =>
    useContext<{ state: GlobalState; dispatch: Dispatch<Action> }>(GlobalContext);
