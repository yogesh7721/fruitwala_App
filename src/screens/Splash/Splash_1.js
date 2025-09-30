import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, Pressable, Dimensions } from 'react-native';
import img from "../../assets/images/png1_Img.png";
import splashPageStyle from "../../style/onbording/SplashStyle";
import style from "../../constants/colors";
import PaginationDots from '../../components/PaginationDots.js';

const { width } = Dimensions.get('window');

const Splash_1 = ({ navigation }) => {

    const totalPages = 3;
    const currentIndex = 0;

    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.navigate('splash2');
        }, 2000);
        return () => clearTimeout(timer);
    }, [navigation]);

    const handlePress = (event) => {
        const touchX = event.nativeEvent.locationX;
        if (touchX > width / 2) {
            navigation.navigate('splash2');
        }
    };

    return (
        <Pressable style={style.container} onPress={handlePress}>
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

export default Splash_1;

const styles = StyleSheet.create({});









































































// import React from "react";
// import { View, Text, StyleSheet, Image, Dimensions, TouchableOpacity } from "react-native";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
// import PaginationDots from "../../components/PaginationDots"; // already in your project

// const { width, height } = Dimensions.get("window");

// const Splash_1 = ({ navigation }) => {
//     const totalPages = 3;
//     const currentPage = 3;

//     return (
//         <View style={styles.container}>
//             {/* Illustration */}
//             <Image
//                 source={require("../../assets/images/card2.jpg")} // replace with your image
//                 style={styles.image}
//                 resizeMode="contain"
//             />

//             {/* Text */}
//             <Text style={styles.title}>Stay Connected 🚀</Text>
//             <Text style={styles.subtitle}>
//                 Get real-time updates, offers, and smooth experience with our app.
//             </Text>

//             {/* Bottom Section */}
//             <View style={styles.bottomContainer}>
//                 <PaginationDots totalPages={totalPages} currentPage={currentPage} />

//                 <TouchableOpacity
//                     style={styles.nextButton}
//                     onPress={() => navigation.navigate('splash2')}
//                 >
//                     <Text style={styles.nextText}>Get Started</Text>
//                     <MaterialCommunityIcons name="arrow-right" size={22} color="#fff" />
//                 </TouchableOpacity>
//             </View>
//         </View>
//     );
// };

// export default Splash_1;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#fff", // simple white background
//         alignItems: "center",
//         justifyContent: "center",
//         paddingHorizontal: 20,
//     },
//     image: {
//         width: width * 0.8,
//         height: height * 0.4,
//         marginBottom: 30,
//     },
//     title: {
//         fontSize: 24,
//         fontWeight: "bold",
//         color: "#333",
//         textAlign: "center",
//         marginBottom: 10,
//     },
//     subtitle: {
//         fontSize: 16,
//         color: "#666",
//         textAlign: "center",
//         lineHeight: 22,
//         marginBottom: 40,
//     },
//     bottomContainer: {
//         alignItems: "center",
//         width: "100%",
//     },
//     nextButton: {
//         flexDirection: "row",
//         alignItems: "center",
//         backgroundColor: "#007bff",
//         paddingVertical: 12,
//         paddingHorizontal: 25,
//         borderRadius: 30,
//         marginTop: 20,
//     },
//     nextText: {
//         color: "#fff",
//         fontSize: 16,
//         fontWeight: "600",
//         marginRight: 8,
//     },
// });
