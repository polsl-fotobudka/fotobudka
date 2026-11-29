import {Text, useColorScheme, View} from 'react-native';
import { useCommonStyles } from "@/constants/common";
import {Link} from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { Body } from "@/components/body";
export default function SettingsScreen() {
    const commonStyles = useCommonStyles();
    const cameraCount = 4;
    return (
        <Body>
          {/*Header*/}
          <View>
            <Link href={"/"}>
                <ThemedText >
                    Wroc
                </ThemedText>
            </Link>
              <ThemedText>
                  {cameraCount} aparaty
              </ThemedText>
          </View>
            <View style={commonStyles.header}>
                <ThemedText style={commonStyles.title}>
                    Ustawienia serii
                </ThemedText>
                <ThemedText>
                    Dostosuj przebieg sesji przed startem
                </ThemedText>
            </View>
            {/*Settings boxes*/}
            <View>
                {/*Photos count*/}
                <View>

                </View>
                {/*Timeout*/}
                <View>

                </View>

            </View>

            {/*Info box*/}
            <View>

            </View>


        </Body>
    );
}
