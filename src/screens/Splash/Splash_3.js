import React, { useEffect } from 'react';
import { Dimensions, Image, Pressable, StyleSheet, View } from 'react-native';
import img from '../../assets/images/png3_img.png';
import splashPageStyle from "../../style/onbording/SplashStyle"
import style from "../../constants/colors"
import PaginationDots from '../../components/PaginationDots.js';
import { Text } from 'react-native';

const { width } = Dimensions.get('window');


const Splash_3 = ({ navigation }) => {

    const totalPages = 3;
    const currentIndex = 2;

    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.navigate("splash4")
        }, 2000);
        return () => setTimeout(timer);
    }, [navigation])

    const handlePress = (event) => {
        const touchX = event.nativeEvent.locationX;
        if (touchX > width / 2) {
            navigation.navigate('splash4');
        }
    };

    return (
        <Pressable onPress={handlePress}
            style={style.container}
        >
            <Image
                source={img}
                style={splashPageStyle.topImg}
            />
            <Text style={splashPageStyle.text}>
                Experience the freshness of handpicked
                fruits delivered straight from the
                farm to your home
            </Text>
            <PaginationDots total={totalPages} currentIndex={currentIndex} />
        </Pressable>
    );
};

export default Splash_3;

const styles = StyleSheet.create({});
