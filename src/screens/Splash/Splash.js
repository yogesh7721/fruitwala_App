import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StyleSheet } from "react-native";

import Splash_gif from "./Splash_gif";
import Splash_1 from "./Splash_1";
import Splash_2 from "./Splash_2";
import Splash_3 from "./Splash_3";
import Splash_4 from "./Splash_4";

const Stack = createNativeStackNavigator();

const Splash = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false, animation: "slide_from_right", }}>
            <Stack.Screen name="splashgif" component={Splash_gif} />
            <Stack.Screen name="splash1" component={Splash_1} />
            <Stack.Screen name="splash2" component={Splash_2} />
            <Stack.Screen name="splash3" component={Splash_3} />
            <Stack.Screen name="splash4" component={Splash_4} />
        </Stack.Navigator>
    );
};

export default Splash;

const styles = StyleSheet.create({});
