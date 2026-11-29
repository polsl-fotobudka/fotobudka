import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {Link} from "expo-router";
import {Body} from "@/components/body";
export default function HomeScreen() {
  return (
   <Body  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
       <Text>Test buildu2222222</Text>
       <Link href="/settings">
           <Text>Przejdz do ustawien</Text>
       </Link>

   </Body>
  );
}
