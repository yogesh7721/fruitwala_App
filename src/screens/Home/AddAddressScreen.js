// import React, { useEffect } from 'react';
// import { ScrollView, StyleSheet, View, TouchableOpacity } from 'react-native';
// import { TextInput, Button, Appbar, Icon, Text } from 'react-native-paper';
// import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
// import { useNavigation } from 'expo-router';
// import addAddressStyle from "../../style/home/add_address_style"
// import { useAddAddressMutation } from '../../redux/apis/addressApi';
// import { useFormik } from 'formik';
// import * as yup from "yup"

// const AddAddressScreen = () => {

//     const [addAddress, { isSuccess }] = useAddAddressMutation()
//     const navigation = useNavigation()

//     const formik = useFormik({
//         initialValues: {
//             username: "",
//             contactNo: "",
//             pincode: "",
//             city: "",
//             locality: "",
//             flatOrBuilding: ""
//         },
//         validationSchema: yup.object({
//             username: yup.string().required(),
//             contactNo: yup.string().required(),
//             pincode: yup.string().required(),
//             city: yup.string().required(),
//             locality: yup.string().required(),
//             flatOrBuilding: yup.string().required(),
//         }),
//         onSubmit: async (values, { resetForm }) => {
//             try {
//                 const savedAddress = await addAddress(values).unwrap();
//                 resetForm();
//                 navigation.navigate("checkout", { address: savedAddress.address });
//             } catch (error) {
//                 console.error("Error saving address:", error);
//             }
//         }
//     })


//     return <>
// <Appbar.Header>
//     <View style={{ flex: 1, flexDirection: "row", alignItems: "center" }}>
//         <Appbar.Action
//             style={{ fontSize: 22, fontWeight: "500", marginLeft: -5 }}
//             onPress={() => navigation.goBack()}
//             icon="chevron-left"
//             size={32}
//         />
//         <Text style={{ fontSize: 18, fontWeight: "700", marginLeft: -10 }}>Add New Address</Text>
//     </View>
// </Appbar.Header>

//         <View style={{ borderBottomColor: '#2f6104ff', borderBottomWidth: 1, }} />
//         <ScrollView contentContainerStyle={addAddressStyle.container}>
//             <View>
//                 <Text style={{ fontWeight: "bold" }}>Personal Details</Text>
//                 <TextInput
//                     value={formik.values.username}
//                     onChangeText={formik.handleChange("username")}
//                     onBlur={formik.handleBlur("username")}
//                     outlineColor='#57883C'
//                     activeOutlineColor='#57883C'
//                     label="UserName"
//                     mode="outlined"
//                     style={addAddressStyle.input}
//                 />
//                 <TextInput
//                     value={formik.values.contactNo}
//                     onChangeText={formik.handleChange("contactNo")}
//                     onBlur={formik.handleBlur("contactNo")}
//                     outlineColor='#57883C'
//                     activeOutlineColor='#57883C'
//                     label="Contact No."
//                     mode="outlined"
//                     keyboardType="numeric"
//                     style={addAddressStyle.input}
//                 />
//                 <TextInput
//                     value={formik.values.pincode}
//                     onChangeText={formik.handleChange("pincode")}
//                     onBlur={formik.handleBlur("pincode")}
//                     outlineColor='#57883C'
//                     activeOutlineColor='#57883C'
//                     label="Pincode"
//                     mode="outlined"
//                     keyboardType="numeric"
//                     style={addAddressStyle.input}
//                 />
//             </View>
//             <View>
//                 <Text style={{ marginTop: 25, fontWeight: "bold", }}>Address Details</Text>
//                 <TextInput
//                     value={formik.values.city}
//                     onChangeText={formik.handleChange("city")}
//                     onBlur={formik.handleBlur("city")}
//                     outlineColor='#57883C'
//                     activeOutlineColor='#57883C'
//                     label="City"
//                     mode="outlined"
//                     style={addAddressStyle.input}
//                 />
//                 <TextInput
//                     value={formik.values.locality}
//                     onChangeText={formik.handleChange("locality")}
//                     onBlur={formik.handleBlur("locality")}
//                     outlineColor='#57883C'
//                     activeOutlineColor='#57883C'
//                     label="Locality"
//                     mode="outlined"
//                     style={addAddressStyle.input}
//                 />
//                 <TextInput
//                     value={formik.values.flatOrBuilding}
//                     onChangeText={formik.handleChange("flatOrBuilding")}
//                     onBlur={formik.handleBlur("flatOrBuilding")}
//                     outlineColor='#57883C'
//                     activeOutlineColor='#57883C'
//                     label="Flat Or Building"
//                     mode="outlined"
//                     style={[addAddressStyle.input, { marginBottom: 20 }]}
//                 />
//             </View>
//             <View>
//                 <TouchableOpacity onPress={formik.handleSubmit}>
//                     <Button mode="contained" style={addAddressStyle.button} buttonColor="#57883C">
//                         Save Address
//                     </Button>
//                 </TouchableOpacity>
//             </View>
//         </ScrollView>
//     </>
// };

// const styles = StyleSheet.create({});
// export default AddAddressScreen;




import React from "react";
import { SafeAreaView, View, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Keyboard, } from "react-native";
import { TextInput, Button, Appbar, Icon, Text } from "react-native-paper";
import addAddressStyle from "../../style/home/add_address_style";
import { useNavigation } from "expo-router";
import { useAddAddressMutation } from "../../redux/apis/addressApi";
import { useFormik } from "formik";
import * as yup from "yup";

const AddAddressScreen = () => {
    const [addAddress] = useAddAddressMutation();
    const navigation = useNavigation();

    const formik = useFormik({
        initialValues: {
            username: "",
            contactNo: "",
            pincode: "",
            city: "",
            locality: "",
            flatOrBuilding: "",
        },
        validationSchema: yup.object({
            username: yup.string().required(),
            contactNo: yup.string().required(),
            pincode: yup.string().required(),
            city: yup.string().required(),
            locality: yup.string().required(),
            flatOrBuilding: yup.string().required(),
        }),
        onSubmit: async (values, { resetForm }) => {
            try {
                const savedAddress = await addAddress(values).unwrap();
                resetForm();
                navigation.navigate("checkout", { address: savedAddress.address });
            } catch (error) {
                console.error("Error saving address:", error);
            }
        },
    });

    const keyboardVerticalOffset = Platform.OS === "ios" ? 100 : 0;

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
            <Appbar.Header>
                <View style={{ flex: 1, flexDirection: "row", alignItems: "center" }}>
                    <Appbar.Action
                        style={{ fontSize: 22, fontWeight: "500", marginLeft: -5 }}
                        onPress={() => navigation.goBack()}
                        icon="chevron-left"
                        size={32}
                    />
                    <Text style={{ fontSize: 18, fontWeight: "700", marginLeft: -10 }}>Add New Address</Text>
                </View>
            </Appbar.Header>

            <View style={{ borderBottomColor: "#2f6104ff", borderBottomWidth: 1 }} />

            {/* Scrollable form with keyboard handling */}
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
                keyboardVerticalOffset={keyboardVerticalOffset}
            >
                <ScrollView
                    style={{ flex: 1, backgroundColor: "white" }}
                    contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
                    keyboardShouldPersistTaps="handled"
                >
                    <View>
                        <Text style={{ fontWeight: "bold" }}>Personal Details</Text>

                        <TextInput
                            value={formik.values.username}
                            onChangeText={formik.handleChange("username")}
                            onBlur={formik.handleBlur("username")}
                            outlineColor="#57883C"
                            activeOutlineColor="#57883C"
                            label="UserName"
                            mode="outlined"
                            style={addAddressStyle.input}
                        />

                        <TextInput
                            value={formik.values.contactNo}
                            onChangeText={formik.handleChange("contactNo")}
                            onBlur={formik.handleBlur("contactNo")}
                            outlineColor="#57883C"
                            activeOutlineColor="#57883C"
                            label="Contact No."
                            mode="outlined"
                            keyboardType="numeric"
                            style={addAddressStyle.input}
                        />

                        <TextInput
                            value={formik.values.pincode}
                            onChangeText={formik.handleChange("pincode")}
                            onBlur={formik.handleBlur("pincode")}
                            outlineColor="#57883C"
                            activeOutlineColor="#57883C"
                            label="Pincode"
                            mode="outlined"
                            keyboardType="numeric"
                            style={addAddressStyle.input}
                        />
                    </View>

                    <View>
                        <Text style={{ marginTop: 25, fontWeight: "bold" }}>
                            Address Details
                        </Text>

                        <TextInput
                            value={formik.values.city}
                            onChangeText={formik.handleChange("city")}
                            onBlur={formik.handleBlur("city")}
                            outlineColor="#57883C"
                            activeOutlineColor="#57883C"
                            label="City"
                            mode="outlined"
                            style={addAddressStyle.input}
                        />

                        <TextInput
                            value={formik.values.locality}
                            onChangeText={formik.handleChange("locality")}
                            onBlur={formik.handleBlur("locality")}
                            outlineColor="#57883C"
                            activeOutlineColor="#57883C"
                            label="Locality"
                            mode="outlined"
                            style={addAddressStyle.input}
                        />

                        <TextInput
                            value={formik.values.flatOrBuilding}
                            onChangeText={formik.handleChange("flatOrBuilding")}
                            onBlur={formik.handleBlur("flatOrBuilding")}
                            outlineColor="#57883C"
                            activeOutlineColor="#57883C"
                            label="Flat Or Building"
                            mode="outlined"
                            style={addAddressStyle.input}
                        />
                    </View>

                    <View>
                        <Button
                            mode="contained"
                            style={addAddressStyle.button}
                            buttonColor="#57883C"
                            onPress={() => {
                                Keyboard.dismiss();
                                formik.handleSubmit();
                            }}
                        >
                            Save Address
                        </Button>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default AddAddressScreen;