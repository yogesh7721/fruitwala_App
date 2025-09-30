import React from 'react';
import { View, ImageBackground, StyleSheet, Text } from 'react-native';
import img from "../../assets/images/png4_img.png"
import splashPageStyle from "../../style/onbording/SplashStyle"
import style from "../../constants/colors"
import { Button } from 'react-native-paper';
import { useNavigation } from 'expo-router';

const Splash_4 = () => {

    const navigation = useNavigation()

    return (
        <View style={style.container}>
            <ImageBackground
                source={img}
                style={splashPageStyle.imageBackground}
                resizeMode="cover"
            >
                <View style={splashPageStyle.bottomContainer}>
                    <Text style={splashPageStyle.title}>Pick from a</Text>
                    <Text style={splashPageStyle.title}>Variety You’ll</Text>
                    <Text style={splashPageStyle.title}>Love</Text>

                    <Button
                        onPress={() => navigation.navigate("registerpage")}
                        // onPress={() => navigation.navigate("loginpage")}
                        // onPress={() => console.log("loginpage")}
                        mode="contained"
                        style={style.btn}>
                        <Text style={{ color: "white" }}>Get Started</Text>
                    </Button>
                </View>
            </ImageBackground>
        </View>
    );
};

export default Splash_4;

const styles = StyleSheet.create({});
