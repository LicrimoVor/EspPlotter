import { FC, ReactNode, memo } from 'react';
import { ThemeProvider as UiThemeProvider } from '@gravity-ui/uikit';

interface ThemeProviderProps {
    children?: ReactNode;
}

/** Провайдер для тем стилей */
export const ThemeProvider: FC<ThemeProviderProps> = memo((props) => {
    const { children } = props;

    return <UiThemeProvider>{children}</UiThemeProvider>;
});
