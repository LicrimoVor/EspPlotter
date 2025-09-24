import { Reducer, createContext, Dispatch, useContext } from 'react';

export type SerialData = {
    hours: number;
    minutes: number;
    seconds: number;
    count: number;
    gps: boolean;
    sd: boolean;
    voltage: number;
};

export interface MainState {
    data: number[][];
    serialData?: SerialData;

    times: number[];
    __time_zero: number;
}

export const MainContext = createContext<{
    state: MainState;
    dispatch: (value: Action) => void;
}>({
    state: {
        data: [],
        times: [],
        __time_zero: Date.now(),
    },
    dispatch: (value: Action) => {},
});

type IActionType = 'updateData';

interface Action {
    type: IActionType;
    payload?: any;
}

export const mainReducer: Reducer<MainState, Action> = (state, action) => {
    switch (action.type) {
        case 'updateData': {
            const data = [...state.data];
            const serialData: string[] = action.payload.split(';');
            serialData.slice(-6).map((v, i) => {
                data[i].push(Number(v));
            });
            let time = (Date.now() - state.__time_zero) / 1000;

            return {
                ...state,
                times: [...state.times, time],
                data,
                serialData: {
                    hours: Number(serialData[0].slice(0, 2)) + 8,
                    minutes: Number(serialData[0].slice(2, 4)),
                    seconds: Number(serialData[0].slice(4, 6)),
                    count: Number(serialData[3]),
                    gps: Boolean(serialData[4]),
                    sd: Boolean(serialData[5]),
                    voltage: Number(serialData[6]),
                },
            };
        }
        default: {
            throw Error('Хз че за актион');
        }
    }
};

export const useMainContext = () =>
    useContext<{ state: MainState; dispatch: Dispatch<Action> }>(MainContext);
