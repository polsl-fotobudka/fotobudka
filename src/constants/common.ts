import { StyleSheet, Text, useColorScheme } from 'react-native';
import {Colors} from "@/constants/theme";
export function useCommonStyles() {
    const theme = useColorScheme() ?? 'dark';
    const colors = Colors[theme];

    return StyleSheet.create({
        screen: {
            flex: 1,
            padding: 24,
            backgroundColor: colors.background,
            color: colors.text,
        },
        title: {
            color: colors.text,
            fontSize: 32,
            fontWeight: '700',
        },
        header: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 15,
            justifyContent: 'center',
        }
    });
}