import { Stack } from 'expo-router';
import {Text, useColorScheme, View} from 'react-native';
import { useCommonStyles } from "@/constants/common";
import {Link} from "expo-router";
import { ThemedText } from "@/components/themed-text";
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}