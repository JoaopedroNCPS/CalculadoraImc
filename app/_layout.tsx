import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
    <Stack.Screen name="index" options={{title:"Calculadora imc", headerShown: true}}/>
  </Stack>;
}
