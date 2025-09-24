import { FC, memo, useCallback, useEffect, useMemo, useReducer, useState } from 'react';

import { Button, Card, Checkbox, Skeleton, Text, TextInput } from '@gravity-ui/uikit';
import { LineChartPro } from '@mui/x-charts-pro';
import { useGlobalContext } from '@/shared/contex/contex';

import { MainContext, mainReducer, MainState, useMainContext } from '../model/context';
import './MainPage.css';
import { colors, dataFields, lines } from '../model/const';

const LAST_ELEMENTS_COUNT = 150;

/** Главная страница */
const MainPageInner: FC = memo(() => {
    const [configDisplay, setConfigDisplay] = useState([true, true, true, true, true, true]);
    const [isDisplayAll, setIsDisplayAll] = useState(true);
    const { state: mainState, dispatch } = useMainContext();
    const { state: globalState } = useGlobalContext();

    useEffect(() => {
        if (!globalState.client) {
            return;
        }
        globalState.client.onmessage = ({ type, data }) => {
            console.log(data);
            dispatch({ type: 'updateData', payload: data });
        };
    }, [globalState, dispatch]);

    const DataComponent = () => (
        <div className="MainPageTexts">
            <Text variant="subheader-3">
                Время:{' '}
                {`${mainState.serialData?.hours}:${mainState.serialData?.minutes}:${mainState.serialData?.seconds}`}
            </Text>
            <Text variant="subheader-3">Кол-во спутников: {mainState.serialData?.count}</Text>
            <Text variant="subheader-3">GPS: {mainState.serialData?.gps ? 'Да' : 'Нет'}</Text>
            <Text variant="subheader-3">SD: {mainState.serialData?.sd ? 'Да' : 'Нет'}</Text>
            <Text variant="subheader-3">АК: {mainState.serialData?.voltage}</Text>
        </div>
    );

    return (
        <div className="MainPage">
            <Card className="MainPageCard">
                {mainState.serialData ? <DataComponent /> : <DataSkeleton />}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'auto auto',
                        gridTemplateRows: 'auto auto auto',
                        gridAutoFlow: 'column',
                        gap: 12,
                        columnGap: 32,
                    }}
                >
                    {lines.map((value, index) => (
                        <Checkbox
                            size="l"
                            defaultChecked={configDisplay[index]}
                            onUpdate={(checked) =>
                                setConfigDisplay(
                                    configDisplay.map((v, j) => (j == index ? checked : v)),
                                )
                            }
                            key={index}
                        >
                            {value}
                        </Checkbox>
                    ))}
                </div>
                <Checkbox
                    defaultChecked={!isDisplayAll}
                    onUpdate={(checked) => setIsDisplayAll(!checked)}
                    size="xl"
                >
                    Показывать последние {LAST_ELEMENTS_COUNT} измерений
                </Checkbox>
                <div style={{ width: '100%', height: '100%' }}>
                    <LineChartPro
                        className="ChartPro"
                        grid={{ horizontal: true }}
                        height={350}
                        skipAnimation
                        xAxis={[
                            {
                                zoom: {
                                    filterMode: 'keep',
                                },
                                data: isDisplayAll
                                    ? mainState.times
                                    : mainState.times.slice(-LAST_ELEMENTS_COUNT),
                            },
                        ]}
                        series={mainState.data.map((v, i) => ({
                            label: lines[i],
                            data: configDisplay[i]
                                ? isDisplayAll
                                    ? v
                                    : v.slice(-LAST_ELEMENTS_COUNT)
                                : [],
                            showMark: false,
                            color: colors[i],
                        }))}
                    ></LineChartPro>
                </div>
            </Card>
        </div>
    );
});

const initialState: MainState = {
    data: [
        ...Array(6)
            // @ts-ignore
            .fill(0)
            .map(() => []),
    ],
    times: [],
    __time_zero: Date.now(),
};

export const MainPage: FC = memo((props) => {
    const [state, dispatch] = useReducer(mainReducer, initialState);

    return (
        <MainContext.Provider value={{ state, dispatch }}>
            <MainPageInner {...props} />
        </MainContext.Provider>
    );
});

export const DataSkeleton: FC = memo((props) => {
    return (
        <div className="MainPageTexts">
            <Text variant="subheader-3" style={{ display: 'flex', alignItems: 'center' }}>
                Время: <Skeleton className="Skeleton" />
            </Text>
            <Text variant="subheader-3" style={{ display: 'flex', alignItems: 'center' }}>
                Кол-во спутников: <Skeleton className="Skeleton" />
            </Text>
            <Text variant="subheader-3" style={{ display: 'flex', alignItems: 'center' }}>
                GPS: <Skeleton className="Skeleton" />
            </Text>
            <Text variant="subheader-3" style={{ display: 'flex', alignItems: 'center' }}>
                SD: <Skeleton className="Skeleton" />
            </Text>
            <Text variant="subheader-3" style={{ display: 'flex', alignItems: 'center' }}>
                АК: <Skeleton className="Skeleton" />
            </Text>
        </div>
    );
});
