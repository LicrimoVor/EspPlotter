export const lines = new Array('Линия 0', 'Линия 1', 'Линия 2', 'Линия 3', 'Линия 6', 'Линия 7');
export const colors = ['#2AA9C4', '#8CE2A0', '#FF9E6D', '#C17FD7', '#FF87A5', '#FFE066'];

export interface DataField {
    label: string;
}

export const dataFields: DataField[] = [
    {
        label: 'Время',
    },
    {
        label: 'Спутники',
    },
    {
        label: 'GPS',
    },
    {
        label: 'SD',
    },
    {
        label: 'AK',
    },
];
