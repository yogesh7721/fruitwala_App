import { ScrollView, StyleSheet, Text, TouchableOpacity, View, KeyboardAvoidingView, Platform } from "react-native"
import { ActivityIndicator, Appbar, Button, TextInput } from "react-native-paper"
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons"
import { useNavigation } from "expo-router"
import addAddressStyle from "../../style/home/add_address_style"
import { useSelector } from "react-redux"
import { useFormik } from "formik"
import * as yup from "yup"
import { useAddAddressMutation } from "../../redux/apis/addressApi"
import { useEffect } from "react"

const AddaddressProceed = () => {
    const navigation = useNavigation()
    const cartItems = useSelector(state => state.cart.items)
    const [addAddress, { isSuccess, isLoading }] = useAddAddressMutation()

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.quantity * item.productPrice,
        0
    );

    const formik = useFormik({
        initialValues: {
            username: "",
            contactNo: "",
            pincode: "",
            city: "",
            locality: "",
            flatOrBuilding: ""
        },
        validationSchema: yup.object({
            username: yup.string().required(),
            contactNo: yup.string().required(),
            pincode: yup.string().required(),
            city: yup.string().required(),
            locality: yup.string().required(),
            flatOrBuilding: yup.string().required(),
        }),
        onSubmit: (values, { resetForm }) => {
            addAddress(values)
            resetForm()
        }
    })

    useEffect(() => {
        if (isSuccess) {
            navigation.navigate("checkout")
        }
    }, [isSuccess])

    return (
        <View style={{ flex: 1 }}>
            <Appbar.Header>
                <TouchableOpacity style={{ marginRight: 15, marginLeft: 10 }}>
                    <MaterialCommunityIcons onPress={() => navigation.goBack()} name="less-than" size={24} color="black" />
                </TouchableOpacity>
                <Appbar.Content title="Add Address" />
            </Appbar.Header>

            <KeyboardAvoidingView
                style={addAddressStyle.container}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
            >
                <ScrollView showsVerticalScrollIndicator={false}>
                    <TextInput
                        value={formik.values.username}
                        onChangeText={formik.handleChange("username")}
                        onBlur={formik.handleBlur("username")}
                        outlineColor='#57883C'
                        activeOutlineColor='#57883C'
                        label="UserName"
                        mode="outlined"
                        style={addAddressStyle.input}
                    />
                    <TextInput
                        value={formik.values.contactNo}
                        onChangeText={formik.handleChange("contactNo")}
                        onBlur={formik.handleBlur("contactNo")}
                        outlineColor='#57883C'
                        activeOutlineColor='#57883C'
                        label="Contact No."
                        mode="outlined"
                        keyboardType="numeric"
                        style={addAddressStyle.input}
                    />
                    <TextInput
                        value={formik.values.pincode}
                        onChangeText={formik.handleChange("pincode")}
                        onBlur={formik.handleBlur("pincode")}
                        outlineColor='#57883C'
                        activeOutlineColor='#57883C'
                        label="Pincode"
                        mode="outlined"
                        keyboardType="numeric"
                        style={addAddressStyle.input}
                    />
                    <TextInput
                        value={formik.values.city}
                        onChangeText={formik.handleChange("city")}
                        onBlur={formik.handleBlur("city")}
                        outlineColor='#57883C'
                        activeOutlineColor='#57883C'
                        label="City"
                        mode="outlined"
                        style={addAddressStyle.input}
                    />
                    <TextInput
                        value={formik.values.locality}
                        onChangeText={formik.handleChange("locality")}
                        onBlur={formik.handleBlur("locality")}
                        outlineColor='#57883C'
                        activeOutlineColor='#57883C'
                        label="Locality"
                        mode="outlined"
                        style={addAddressStyle.input}
                    />
                    <TextInput
                        value={formik.values.flatOrBuilding}
                        onChangeText={formik.handleChange("flatOrBuilding")}
                        onBlur={formik.handleBlur("flatOrBuilding")}
                        outlineColor='#57883C'
                        activeOutlineColor='#57883C'
                        label="Flat Or Building"
                        mode="outlined"
                        style={[addAddressStyle.input, { marginBottom: 100 }]}
                    />
                </ScrollView>
            </KeyboardAvoidingView>

            <View style={[addAddressStyle.deliverycard, { position: "absolute", bottom: 0, left: 0, right: 0 }]}>
                <View style={addAddressStyle.bottomRow}>
                    <View>
                        <Text style={addAddressStyle.price}>Total Price : ₹ {totalPrice}</Text>
                        <Text style={addAddressStyle.breakout}>View Breakout</Text>
                    </View>
                    <Button
                        onPress={formik.handleSubmit}
                        mode="contained"
                        style={addAddressStyle.orderBtn}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator
                                animating={true}
                                size="small"
                                color="white"
                            />
                        ) : (
                            "Place Order"
                        )}
                    </Button>
                </View>
            </View>
        </View>
    )
}
export default AddaddressProceed
