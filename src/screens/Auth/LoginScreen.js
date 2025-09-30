import React, { useEffect } from 'react'
import style from "../../constants/colors"
import loginPageStyle from "../../style/onbording/login_page_style"
import { Image, StyleSheet, View } from 'react-native'
import loginImage from "../../assets/images/login_img.jpg"
import { ActivityIndicator, Button, Text, TextInput } from 'react-native-paper';
import { useNavigation } from 'expo-router'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { useUserLoginMutation } from '../../redux/apis/authApi'

const LoginScreen = () => {
    const [userLogin, { isSuccess, isLoading, data }] = useUserLoginMutation()
    const navigation = useNavigation()

    const formik = useFormik({
        initialValues: {
            name: "Yogesh",
            contact: "9527047738",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter name"),
            contact: yup.string().required("Enter contact").min(10, "Contact must be at least 10 digits").max(10, "Contact must be exactly 10 digits").matches(/^[0-9]+$/, "Contact must contain only numbers"),
        }),
        onSubmit: (values, { resetForm }) => {
            userLogin(values)
            // resetForm()
        }
    })

    useEffect(() => {
        if (isSuccess && data?.userId) {
            navigation.navigate("otpscreen", { userId: data.userId });
        }
    }, [isSuccess, data]);

    return <>
        <View style={style.container}>
            <Image source={loginImage} style={loginPageStyle.topImage} />

            <View style={loginPageStyle.inputContainer}>

                <TextInput
                    value={formik.values.name}
                    onChangeText={formik.handleChange("name")}
                    onBlur={formik.handleBlur("name")}
                    label="name"
                    mode="outlined"
                    outlineColor='#57883C'
                    activeOutlineColor='#57883C'
                    style={loginPageStyle.input} />
                {
                    (formik.touched.name && formik.errors.name) &&
                    <Text style={{ color: "red" }}>{formik.errors.name}</Text>
                }

                <TextInput
                    value={formik.values.contact}
                    onChangeText={formik.handleChange("contact")}
                    onBlur={formik.handleBlur("contact")}
                    label="Contact No"
                    mode="outlined"
                    keyboardType="numeric"
                    outlineColor='#57883C'
                    activeOutlineColor='#57883C'
                    style={loginPageStyle.input}
                />
                {
                    (formik.touched.contact && formik.errors.contact) &&
                    <Text style={{ color: "red" }}>{formik.errors.contact}</Text>
                }

                <Button
                    onPress={formik.handleSubmit}
                    mode="contained"
                    style={style.btn}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator
                            animating={true}
                            size="small"
                            color="white"
                        />
                    ) : (
                        "Sign In"
                    )}
                </Button>
            </View>
        </View>
    </>
}

export default LoginScreen

const styles = StyleSheet.create({});







