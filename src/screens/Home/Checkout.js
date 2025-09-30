
// import React from "react";
// import { Image, StyleSheet, Text, TouchableOpacity, View, ScrollView } from "react-native";
// import { ActivityIndicator, Appbar, Button, Card, RadioButton } from "react-native-paper";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import { useSelector } from "react-redux";
// import { useFormik } from "formik";
// import * as yup from "yup";
// import { useAddOrderMutation } from "../../redux/apis/order.api";
// import checkoutStyle from "../../style/home/checkout_style";

// const days = [
//     { label: "Same Day", date: "2025-04-22" },
//     { label: "Standard", date: "12 Mar 2025" },
//     { label: "Day After", date: "13 Mar 2025" },
// ];

// const slots = ["6 PM to 9 PM", "7 AM to 10 AM", "09:30 AM to 12:30 PM"];
// const packages = ["Crate Box", "Carton Box", "Cotton Bag"];

// const Checkout = () => {
//     const navigation = useNavigation();
//     const cartItems = useSelector((state) => state.cart.items);
//     const { userId } = useSelector((state) => state.auth);
//     const [createOrder, { isLoading }] = useAddOrderMutation();
//     const route = useRoute();
//     const { address } = route.params || {};

//     const subtotal = cartItems.reduce(
//         (sum, item) => sum + item.quantity * item.productPrice,
//         0
//     );
//     const delivery = 20;
//     const gst = subtotal * 0.05;
//     const totalPrice = subtotal + delivery + gst;

//     const formik = useFormik({
//         initialValues: {
//             scheduledDeliveryDate: "Same Day",
//             deliverySlot: "7 AM to 10 AM",
//             packagingType: "Crate Box",
//             paymentMethod: "upi",
//         },
//         validationSchema: yup.object({
//             scheduledDeliveryDate: yup.string().required(),
//             deliverySlot: yup.string().required(),
//             packagingType: yup.string().required(),
//             paymentMethod: yup.string().required(),
//         }),
//         onSubmit: async () => {
//             if (!address || cartItems.length === 0) return;

//             const products = cartItems.map((item) => {
//                 const qty = parseInt(item.quantity, 10) || 1;
//                 const price = parseFloat(item.productPrice) || 0;

//                 return {
//                     product: item._id,
//                     quantity: qty,
//                     price,
//                     amount: qty * price,
//                 };
//             });

//             const orderData = {
//                 userID: userId,
//                 products,
//                 address: address._id || address.id,
//                 amount: totalPrice,
//                 scheduledDeliveryDate: formik.values.scheduledDeliveryDate,
//                 deliverySlot: formik.values.deliverySlot,
//                 packagingType: formik.values.packagingType,
//                 paymentMethod: formik.values.paymentMethod,
//             };

//             try {
//                 await createOrder(orderData).unwrap();
//                 navigation.navigate("success");
//             } catch (error) {
//                 console.error("Order Failed", error);
//             }
//         },
//     });

//     if (isLoading) {
//         return (
//             <View style={styles.loading}>
//                 <ActivityIndicator size="large" color="green" />
//                 <Text>Loading...</Text>
//             </View>
//         );
//     }

//     return (
//         <View style={checkoutStyle.container}>
//             <Appbar.Header>
//                 <View style={{ flexDirection: "row", alignItems: "center" }}>
//                     <Appbar.Action
//                         onPress={() => navigation.goBack()} icon="chevron-left" size={34} />
//                     <Text style={{ fontSize: 18, fontWeight: "600" }}>Checkout</Text>
//                 </View>
//             </Appbar.Header>

//             <ScrollView
//                 showsVerticalScrollIndicator={false}
//                 contentContainerStyle={{ paddingBottom: 200 }}
//             >
//                 {/* Cart Items */}
//                 {cartItems.map((item) => (
//                     <Card
//                         key={item._id || item.id}
//                         style={[checkoutStyle.card, { marginBottom: 10 }]}
//                     >
//                         <View style={{ flexDirection: "row" }}>
//                             <Image
//                                 source={{ uri: item.productImage }}
//                                 style={checkoutStyle.img}
//                                 resizeMode="contain"
//                             />
//                             <View style={checkoutStyle.line} />
//                             <View style={{ flex: 1, paddingLeft: 10 }}>
//                                 <Text style={checkoutStyle.name}>{item.productName}</Text>
//                                 <Text style={checkoutStyle.price}>
//                                     ₹ {item.productPrice} /Kg
//                                 </Text>
//                                 <Text style={{ marginTop: 5 }}>
//                                     Quantity: {item.quantity}
//                                 </Text>
//                             </View>
//                         </View>
//                     </Card>
//                 ))}

//                 {/* Scheduled Delivery */}
//                 <Text style={checkoutStyle.heading}>Scheduled Delivery</Text>
//                 <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//                     {days.map((d) => (
//                         <TouchableOpacity
//                             key={d.label}
//                             style={[
//                                 checkoutStyle.optionBox,
//                                 formik.values.scheduledDeliveryDate === d.label &&
//                                 checkoutStyle.activeOption,
//                             ]}
//                             onPress={() =>
//                                 formik.setFieldValue("scheduledDeliveryDate", d.label)
//                             }
//                         >
//                             <Text
//                                 style={[
//                                     checkoutStyle.optionText,
//                                     formik.values.scheduledDeliveryDate === d.label &&
//                                     checkoutStyle.activeText,
//                                 ]}
//                             >
//                                 {d.label}
//                             </Text>
//                             <Text
//                                 style={[
//                                     checkoutStyle.dateText,
//                                     formik.values.scheduledDeliveryDate === d.label &&
//                                     checkoutStyle.activeText,
//                                 ]}
//                             >
//                                 {d.date}
//                             </Text>
//                         </TouchableOpacity>
//                     ))}
//                 </ScrollView>

//                 <Text style={checkoutStyle.heading}>Select Slot</Text>
//                 <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//                     {slots.map((slot) => (
//                         <TouchableOpacity
//                             key={slot}
//                             style={[
//                                 checkoutStyle.slotButton,
//                                 formik.values.deliverySlot === slot &&
//                                 checkoutStyle.activeSlot,
//                             ]}
//                             onPress={() => formik.setFieldValue("deliverySlot", slot)}
//                         >
//                             <Text
//                                 style={[
//                                     checkoutStyle.slotText,
//                                     formik.values.deliverySlot === slot &&
//                                     checkoutStyle.activeText,
//                                 ]}
//                             >
//                                 {slot}
//                             </Text>
//                         </TouchableOpacity>
//                     ))}
//                 </ScrollView>

//                 {/* Packaging */}
//                 <Text style={checkoutStyle.heading}>Packaging Type</Text>
//                 <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//                     {packages.map((pkg) => (
//                         <TouchableOpacity
//                             key={pkg}
//                             style={[
//                                 checkoutStyle.packageBox,
//                                 formik.values.packagingType === pkg &&
//                                 checkoutStyle.activeOption,
//                             ]}
//                             onPress={() => formik.setFieldValue("packagingType", pkg)}
//                         >
//                             <Text
//                                 style={[
//                                     checkoutStyle.packageText,
//                                     formik.values.packagingType === pkg &&
//                                     checkoutStyle.activeText,
//                                 ]}
//                             >
//                                 {pkg}
//                             </Text>
//                         </TouchableOpacity>
//                     ))}
//                 </ScrollView>

//                 {/* Payment Method */}
//                 <View style={checkoutStyle.paymentCard}>
//                     <Text style={checkoutStyle.heading}>Select Payment Method</Text>

//                     <RadioButton.Group
//                         onValueChange={(value) => formik.setFieldValue("paymentMethod", value)}
//                         value={formik.values.paymentMethod}
//                     >
//                         <View style={checkoutStyle.optionRow}>
//                             <RadioButton value="upi" color="green" />
//                             <Text style={{ color: "#5d5959ff", }}>Online Payment</Text>
//                         </View>

//                         <View style={checkoutStyle.optionRow}>
//                             <RadioButton value="cod" color="green" />
//                             <Text style={{ color: "#5d5959ff", }}>Cash on Delivery</Text>
//                         </View>
//                     </RadioButton.Group>
//                 </View>

//             </ScrollView>

//             <View style={checkoutStyle.bottomCard}>
//                 <View style={checkoutStyle.addressRow}>
//                     <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", marginBottom: 8 }}>
//                         <Text style={checkoutStyle.title}>Delivering To,</Text>
//                         <TouchableOpacity onPress={() => navigation.navigate("selectAddress")}>
//                             <Text style={checkoutStyle.change}>Change</Text>
//                         </TouchableOpacity>
//                     </View>
//                     <View style={{ flexDirection: "row" }}>
//                         <MaterialCommunityIcons name="home" size={24} color="green" />
//                         {address ? (
//                             <Text style={checkoutStyle.addressText}>
//                                 {address.username}, {address.contactNo}{"\n"}
//                                 {address.flatOrBuilding}, {address.locality}, {address.city}{" "}
//                                 {address.pincode}
//                             </Text>
//                         ) : (
//                             <Text style={checkoutStyle.addressText}>No address found</Text>
//                         )}
//                     </View>
//                 </View>

//                 <View style={checkoutStyle.bottomRow} >
//                     <View >
//                         <Text style={{ fontWeight: "bold" }}>Total Price : </Text>
//                         {/* <Text style={{ color: "#f2550cff", }}>View Breakout</Text> */}
//                     </View>

//                     <Text style={checkoutStyle.price}>
//                         Rs.{" "}
//                         {(
//                             cartItems.reduce((sum, item) => sum + item.quantity * item.productPrice, 0) +
//                             20 +
//                             cartItems.reduce((sum, item) => sum + item.quantity * item.productPrice, 0) * 0.05
//                         ).toFixed(2)}
//                     </Text>
//                     <Button
//                         onPress={formik.handleSubmit}
//                         mode="contained"
//                         style={checkoutStyle.orderBtn}
//                         disabled={isLoading}
//                     >
//                         {isLoading ? (
//                             <ActivityIndicator animating size="small" color="white" />
//                         ) : (
//                             "Place Order"
//                         )}
//                     </Button>
//                 </View>
//                 {/* </View> */}
//             </View>
//         </View>
//     );
// };

// export default Checkout;

// const styles = StyleSheet.create({
//     loading: { flex: 1, justifyContent: "center", alignItems: "center" },
// });



import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View, ScrollView } from "react-native";
import { ActivityIndicator, Appbar, Button, Card, RadioButton } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { useFormik } from "formik";
import * as yup from "yup";
import { useAddOrderMutation } from "../../redux/apis/order.api";
import checkoutStyle from "../../style/home/checkout_style";
import { LinearGradient } from "expo-linear-gradient";

const days = [
    { label: "Same Day", date: "2025-04-22" },
    { label: "Standard", date: "12 Mar 2025" },
    { label: "Day After", date: "13 Mar 2025" },
];

const slots = ["6 PM to 9 PM", "7 AM to 10 AM", "09:30 AM to 12:30 PM"];
const packages = ["Crate Box", "Carton Box", "Cotton Bag"];

const Checkout = () => {
    const navigation = useNavigation();
    const cartItems = useSelector((state) => state.cart.items);
    const { userId } = useSelector((state) => state.auth);
    const [createOrder, { isLoading }] = useAddOrderMutation();
    const route = useRoute();
    const { address } = route.params || {};

    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.quantity * item.productPrice,
        0
    );
    const delivery = 20;
    const gst = subtotal * 0.05;
    const totalPrice = subtotal + delivery + gst;

    const formik = useFormik({
        initialValues: {
            scheduledDeliveryDate: "Same Day",
            deliverySlot: "7 AM to 10 AM",
            packagingType: "Crate Box",
            paymentMethod: "upi",
        },
        validationSchema: yup.object({
            scheduledDeliveryDate: yup.string().required(),
            deliverySlot: yup.string().required(),
            packagingType: yup.string().required(),
            paymentMethod: yup.string().required(),
        }),
        onSubmit: async () => {
            if (!address || cartItems.length === 0) return;

            const item = cartItems[0];
            const quantity = parseInt(item.quantity, 10) || 1;
            const price = parseFloat(item.productPrice) || 0;

            const orderData = {
                userId: userId,
                product: item._id,
                quantity,
                amount: quantity * price,
                address: address._id,
                scheduledDeliveryDate: formik.values.scheduledDeliveryDate,
                deliverySlot: formik.values.deliverySlot,
                packagingType: formik.values.packagingType,
                paymentMethod: formik.values.paymentMethod,
            };

            try {
                await createOrder(orderData).unwrap();
                navigation.navigate("success");
            } catch (error) {
                console.error("Order Failed", error);
            }
        },
    });

    if (isLoading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="green" />
                <Text>Loading...</Text>
            </View>
        );
    }

    return (
        <View style={checkoutStyle.container}>
            <Appbar.Header>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Appbar.Action
                        onPress={() => navigation.goBack()} icon="chevron-left" size={34} />
                    <Text style={{ fontSize: 18, fontWeight: "600" }}>Checkout</Text>
                </View>
            </Appbar.Header>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 200, paddingTop: 15 }}
            >
                {cartItems.map((item) => (
                    <Card
                        key={item._id || item.id}
                        style={checkoutStyle.card}
                    >
                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <Image
                                source={{ uri: item.productImage }}
                                style={checkoutStyle.img}
                                resizeMode="contain"
                            />
                            <View style={checkoutStyle.line} />
                            <View style={{ flex: 1, paddingLeft: 10 }}>
                                <Text style={checkoutStyle.name}>{item.productName}</Text>
                                <Text style={checkoutStyle.price}>
                                    ₹ {item.productPrice} /Kg
                                </Text>
                                <Text style={{ marginTop: 5 }}>
                                    Quantity: {item.quantity}
                                </Text>
                            </View>
                        </View>
                    </Card>
                ))}

                {/* Scheduled Delivery */}
                <Text style={checkoutStyle.heading}>Scheduled Delivery</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {days.map((d) => (
                        <TouchableOpacity
                            key={d.label}
                            style={[
                                checkoutStyle.optionBox,
                                formik.values.scheduledDeliveryDate === d.label &&
                                checkoutStyle.activeOption,
                            ]}
                            onPress={() =>
                                formik.setFieldValue("scheduledDeliveryDate", d.label)
                            }
                        >
                            <Text
                                style={[
                                    checkoutStyle.optionText,
                                    formik.values.scheduledDeliveryDate === d.label &&
                                    checkoutStyle.activeText,
                                ]}
                            >
                                {d.label}
                            </Text>
                            <Text
                                style={[
                                    checkoutStyle.dateText,
                                    formik.values.scheduledDeliveryDate === d.label &&
                                    checkoutStyle.activeText,
                                ]}
                            >
                                {d.date}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <Text style={checkoutStyle.heading}>Select Slot</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {slots.map((slot) => (
                        <TouchableOpacity
                            key={slot}
                            style={[
                                checkoutStyle.slotButton,
                                formik.values.deliverySlot === slot &&
                                checkoutStyle.activeSlot,
                            ]}
                            onPress={() => formik.setFieldValue("deliverySlot", slot)}
                        >
                            <Text
                                style={[
                                    checkoutStyle.slotText,
                                    formik.values.deliverySlot === slot &&
                                    checkoutStyle.activeText,
                                ]}
                            >
                                {slot}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Packaging */}
                <Text style={checkoutStyle.heading}>Packaging Type</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {packages.map((pkg) => (
                        <TouchableOpacity
                            key={pkg}
                            style={[
                                checkoutStyle.packageBox,
                                formik.values.packagingType === pkg &&
                                checkoutStyle.activeOption,
                            ]}
                            onPress={() => formik.setFieldValue("packagingType", pkg)}
                        >
                            <Text
                                style={[
                                    checkoutStyle.packageText,
                                    formik.values.packagingType === pkg &&
                                    checkoutStyle.activeText,
                                ]}
                            >
                                {pkg}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Payment Method */}
                <View style={checkoutStyle.paymentCard}>
                    <Text style={checkoutStyle.heading}>Select Payment Method</Text>

                    <RadioButton.Group
                        onValueChange={(value) => formik.setFieldValue("paymentMethod", value)}
                        value={formik.values.paymentMethod}
                    >
                        <View style={checkoutStyle.optionRow}>
                            <RadioButton value="upi" color="green" />
                            <Text style={{ color: "#5d5959ff", }}>Online Payment</Text>
                        </View>

                        <View style={checkoutStyle.optionRow}>
                            <RadioButton value="cod" color="green" />
                            <Text style={{ color: "#5d5959ff", }}>Cash on Delivery</Text>
                        </View>
                    </RadioButton.Group>
                </View>

            </ScrollView>

            <View style={checkoutStyle.bottomCard}>
                <View style={checkoutStyle.addressRow}>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", marginBottom: 8 }}>
                        <Text style={checkoutStyle.title}>Delivering To,</Text>
                        <TouchableOpacity onPress={() => navigation.navigate("selectAddress")}>
                            <Text style={checkoutStyle.change}>Change</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ flexDirection: "row" }}>
                        <MaterialCommunityIcons name="home" size={24} color="green" />
                        {address ? (
                            <Text style={checkoutStyle.addressText}>
                                {address.username}, {address.contactNo}{"\n"}
                                {address.flatOrBuilding}, {address.locality}, {address.city}{" "}
                                {address.pincode}
                            </Text>
                        ) : (
                            <Text style={checkoutStyle.addressText}>No address found</Text>
                        )}
                    </View>
                </View>

                <View style={checkoutStyle.bottomRow}>
                    {/* LEFT: Price Info */}
                    <View style={{ flex: 1 }}>
                        <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                            Total Price : Rs.{totalPrice}
                        </Text>
                        <Text style={checkoutStyle.breakout}>View Breakout</Text>
                    </View>

                    <TouchableOpacity
                        onPress={formik.handleSubmit}
                        disabled={isLoading}
                        style={checkoutStyle.orderBtn}
                    >
                        <LinearGradient
                            colors={["#57883C", "#57883C"]}
                            style={checkoutStyle.btnGradient}
                        >
                            {isLoading ? (
                                <ActivityIndicator animating size="small" color="white" />
                            ) : (
                                <Text style={checkoutStyle.btnText}>Place Order</Text>
                            )}
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
        </View >
    );
};

export default Checkout;

const styles = StyleSheet.create({
    loading: { flex: 1, justifyContent: "center", alignItems: "center" },
});

