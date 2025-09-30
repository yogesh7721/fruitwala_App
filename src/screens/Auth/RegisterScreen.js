import React from 'react'
import style from "../../constants/colors"
import loginPageStyle from "../../style/onbording/login_page_style"
import { Image, StyleSheet, View } from 'react-native'
import loginImage from "../../assets/images/login_img.jpg"
import { Button, TextInput } from 'react-native-paper';
import { useNavigation } from 'expo-router'

const RegisterScreen = () => {
    const navigation = useNavigation()

    return <>
        <View style={style.container}>
            <Image source={loginImage} style={loginPageStyle.topImage} />

            <View style={loginPageStyle.inputContainer}>
                <TextInput
                    label="Name"
                    mode="outlined"
                    outlineColor='#57883C'
                    activeOutlineColor='#57883C'
                    style={loginPageStyle.input}
                />
                <TextInput
                    label="Email"
                    mode="outlined"
                    outlineColor='#57883C'
                    activeOutlineColor='#57883C'
                    style={loginPageStyle.input}
                />
                <TextInput
                    label="Contact No"
                    mode="outlined"
                    outlineColor='#57883C'
                    activeOutlineColor='#57883C'
                    style={loginPageStyle.input}
                />
                <TextInput
                    label="Gender"
                    mode="outlined"
                    outlineColor='#57883C'
                    activeOutlineColor='#57883C'
                    style={loginPageStyle.input}
                />

                <Button
                    onPress={() => navigation.navigate("loginpage")}
                    mode="contained"
                    style={style.btn}>
                    signup
                </Button>

            </View>
        </View>
    </>
}

export default RegisterScreen

const styles = StyleSheet.create({});