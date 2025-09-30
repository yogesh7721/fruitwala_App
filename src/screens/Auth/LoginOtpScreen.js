// import React, { useEffect } from 'react'
// import { Image, StyleSheet, Text, View } from 'react-native'
// import { OtpInput } from "react-native-otp-entry";
// import loginPageStyle from "../../style/onbording/login_page_style"
// import loginImage from "../../assets/images/login_img.jpg"
// import style from "../../constants/colors"
// import { useNavigation } from 'expo-router';
// import { ActivityIndicator, Button } from 'react-native-paper';
// import { useFormik } from 'formik';
// import *as yup from 'yup'
// import { useUserOptMutation } from '../../redux/apis/authApi';
// import { useRoute } from '@react-navigation/native';

// const LoginOtpScreen = () => {
//     const [userOtp, { isSuccess, isError, isLoading, data }] = useUserOptMutation()
//     const navigation = useNavigation()
//     const route = useRoute()

//     const { userId } = route.params

//     const formik = useFormik({
//         initialValues: {
//             otp: "",
//         },
//         validationSchema: yup.object({
//             otp: yup.string().required("Enter Otp"),
//         }),
//         onSubmit: (values, { resetForm }) => {
//             userOtp({ userId, otp: values.otp })
//             // resetForm()
//         }
//     })
//     useEffect(() => {
//         if (isSuccess && data) {
//             navigation.navigate("homescreen");
//         } else if (isError) {
//             alert("Invalid OTP, please try again!");
//         }
//     }, [isSuccess, isError, data])

//     return <>
//         <View style={style.container}>

//             <Image source={loginImage} style={loginPageStyle.topImage} />

//             <Text style={loginPageStyle.otpInstruction}>Enter OTP we have sent to you</Text>

//             <OtpInput
//                 numberOfDigits={4}
//                 value={formik.values.otp}
//                 onTextChange={(otp) => formik.setFieldValue("otp", otp)}
//                 onBlur={() => formik.setFieldTouched("otp")}
//                 theme={{
//                     containerStyle: loginPageStyle.otpWrapper,
//                     pinCodeContainerStyle: loginPageStyle.otpBox,
//                     pinCodeTextStyle: {
//                         fontSize: 20,
//                         color: "#000",
//                         fontWeight: "bold",
//                     },
//                 }}
//             />

//             {formik.touched.otp && formik.errors.otp && (
//                 <Text style={{ color: "red" }}>{formik.errors.otp}</Text>
//             )}

//             <Text style={loginPageStyle.otpInfoText}>Didn't Received OTP ?
//                 <Text style={{ color: "#FF872C" }}> Resend</Text>
//             </Text>

//             <Button
//                 onPress={formik.handleSubmit}
//                 mode="contained"
//                 style={style.btn}
//                 disabled={isLoading}
//             >
//                 {isLoading ? (
//                     <ActivityIndicator
//                         animating={true}
//                         size="small"
//                         color="white"
//                     />
//                 ) : (
//                     "Sign In"
//                 )}
//             </Button>

//         </View>
//     </>
// }

// export default LoginOtpScreen

// const styles = StyleSheet.create({})






import React, { useEffect } from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import { OtpInput } from "react-native-otp-entry";
import loginPageStyle from "../../style/onbording/login_page_style"
import loginImage from "../../assets/images/login_img.jpg"
import style from "../../constants/colors"
import { useNavigation } from 'expo-router';
import { ActivityIndicator, Button } from 'react-native-paper';
import { useFormik } from 'formik';
import *as yup from 'yup'
import { useUserOptMutation } from '../../redux/apis/authApi';
import { useRoute } from '@react-navigation/native';
import { useState } from "react";

const LoginOtpScreen = () => {
    const [userOtp, { isSuccess, isError, isLoading, data }] = useUserOptMutation()
    const [otpKey, setOtpKey] = useState(0);
    const navigation = useNavigation()
    const route = useRoute()
    const { userId } = route.params

    const handleResend = () => {
        formik.setFieldValue("otp", "");
        formik.setTouched({ otp: false });
        setOtpKey(prev => prev + 1);
    }

    const formik = useFormik({
        initialValues: {
            otp: "",
        },
        validationSchema: yup.object({
            otp: yup.string().required("Enter Otp"),
        }),
        onSubmit: (values) => {
            userOtp({ userId, otp: values.otp })
        }
    })

    useEffect(() => {
        if (isSuccess && data) {
            navigation.navigate("homescreen");
        } else if (isError) {
            alert("Invalid OTP, please try again!");
        }
    }, [isSuccess, isError, data])

    return (
        <View style={style.container}>
            <Image source={loginImage} style={loginPageStyle.topImage} />

            <Text style={loginPageStyle.otpInstruction}>
                Enter OTP we have sent to you
            </Text>

            <OtpInput
                key={otpKey}
                numberOfDigits={4}
                value={formik.values.otp}
                onTextChange={(otp) => formik.setFieldValue("otp", otp)}
                onBlur={() => formik.setFieldTouched("otp")}
                theme={{
                    containerStyle: loginPageStyle.otpWrapper,
                    pinCodeContainerStyle: loginPageStyle.otpBox,
                    pinCodeTextStyle: {
                        fontSize: 20,
                        color: "#000",
                        fontWeight: "bold",
                    },
                }}
            />

            <Text style={loginPageStyle.otpInfoText}>
                Didn't Received OTP ?
                <Text onPress={handleResend} style={{ color: "#FF872C" }}>
                    {" "}Resend
                </Text>
            </Text>

            <Button
                onPress={formik.handleSubmit}
                mode="contained"
                style={style.btn}
                disabled={isLoading}
            >
                {isLoading ? (
                    <ActivityIndicator animating={true} size="small" color="white" />
                ) : (
                    "Sign In"
                )}
            </Button>
        </View>
    );
};

export default LoginOtpScreen
const styles = StyleSheet.create({})
