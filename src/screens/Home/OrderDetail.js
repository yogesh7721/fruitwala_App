
// import React, { useEffect } from "react";
// import { Image, StyleSheet, Text, TouchableOpacity, View, FlatList, ScrollView } from "react-native";
// import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
// import { useNavigation } from "expo-router";
// import { Appbar, Button, Icon } from "react-native-paper";
// import { useCancelOrderMutation } from "../../redux/apis/order.api";
// import { useSelector } from "react-redux";
// import Toast from "react-native-toast-message";

// const OrderDetail = ({ route }) => {
//     const { userId } = useSelector((state) => state.auth);
//     const [cancelOrder, { isSuccess, isError, error }] = useCancelOrderMutation();
//     const navigation = useNavigation();
//     const { order } = route.params;

//     const renderItem = ({ item }) => (
//         <View style={styles.card}>
//             <Image source={{ uri: item.product?.productImage }} style={styles.image} />
//             <View style={styles.info}>
//                 <Text style={styles.name}>{item.product?.productName}</Text>
//                 <Text style={styles.name}>Item Amount: ₹ {item.product?.productPrice}</Text>
//                 <Text style={styles.qty}>Quantity: {item.quantity}</Text>
//             </View>
//         </View>
//     );

//     const deliveryCharges = order.deliveryCharges || 20;
//     const subtotal = order.amount || 0;
//     const gst = subtotal * 0.05;

//     useEffect(() => {
//         if (isSuccess) {
//             Toast.show({
//                 type: "success",
//                 text1: "Order cancelled successfully!",
//             });
//             navigation.navigate("order");
//         }
//         if (isError) {
//             Toast.show({
//                 type: "error",
//                 text1: "Failed to cancel order",
//                 text2: error?.data?.message || "Something went wrong",
//             });
//         }
//     }, [isSuccess, isError, error]);
//     return (
//         <View style={styles.container}>
//             <Appbar.Header>
//                 <TouchableOpacity style={{ marginRight: 15, marginLeft: 10 }}>
//                     <MaterialCommunityIcons onPress={() => navigation.goBack()} name="less-than" size={24} color="black" />
//                 </TouchableOpacity>
//                 <Appbar.Content title="Order Details" />

//                 <Button onPress={() => cancelOrder({ orderId: order._id })}
//                     mode="contained" style={{ backgroundColor: "green", borderRadius: 10 }} contentStyle={{ height: 40 }} labelStyle={{ fontSize: 15 }}>Order Cancel
//                 </Button>
//             </Appbar.Header>

//             <ScrollView showsVerticalScrollIndicator={false}>
//                 <View style={{ margin: 10, backgroundColor: "#f5f5f5", padding: 20, borderRadius: 10, }}>
//                     <View style={styles.title}>
//                         <Icon source="cart" size={30} color="green" />
//                         <Text style={styles.text}>Products</Text>
//                         <Button mode="contained" style={{ backgroundColor: "green", borderRadius: 10, marginLeft: 60 }}
//                             contentStyle={{ height: 40 }}
//                             labelStyle={{ fontSize: 15 }}>Bill Receipt</Button>
//                     </View>
//                     <View style={styles.line}></View>
//                     <FlatList
//                         data={order.products}
//                         renderItem={renderItem}
//                         keyExtractor={(item, index) => index.toString()}
//                         scrollEnabled={false}
//                         showsVerticalScrollIndicator={false}
//                     />
//                 </View>

//                 {/* Bill Summary */}
//                 <View style={{ backgroundColor: "#F5F5F5", margin: 10, borderRadius: 10 }}>
//                     <View style={{ gap: 10 }}>
//                         <View style={{ alignItems: "center", flexDirection: "row", gap: 10, padding: 10 }}>
//                             <MaterialIcons name="done-outline" color="#57883C" size={24} />
//                             <Text style={{ fontSize: 20 }}>Bill Summary</Text>
//                         </View>

//                         <View style={{ gap: 10, paddingHorizontal: 10 }}>
//                             <View style={styles.rowBetween}>
//                                 <Text>👤 Username:</Text>
//                                 <Text style={styles.detail}>{order.address?.username}</Text>

//                             </View>
//                             <View style={styles.rowBetween}>
//                                 <Text>📞 Contact:</Text>
//                                 <Text style={styles.detail}>{order.address?.contactNo}</Text>
//                             </View>
//                             <View style={styles.rowBetween}>
//                                 <Text>🏠 Address:</Text>
//                                 <Text style={styles.detail}>
//                                     {order.address?.flatOrBuilding}, {order.address?.locality}, {order.address?.city} - {order.address?.pincode}
//                                 </Text>
//                             </View>
//                             <View style={styles.rowBetween}>
//                                 <Text>📦 Packaging Type:</Text>
//                                 <Text style={styles.detail}>{order.packagingType}</Text>
//                             </View>
//                             <View style={styles.rowBetween}>
//                                 <Text>⏰ Delivery Slot:</Text>
//                                 <Text style={styles.detail}>{order.deliverySlot}</Text>
//                             </View>
//                             <View style={styles.rowBetween}>
//                                 <Text>📋 Status:</Text>
//                                 <Text style={styles.detail}>{order.status}</Text>
//                             </View>

//                             <View style={styles.rowBetween}>
//                                 <Text>🛒 Total Quantity:</Text>
//                                 <Text style={styles.qty}>{order.quantity}</Text>
//                             </View>

//                             <View style={styles.rowBetween}>
//                                 <Text>🚚 Delivery Charges:</Text>
//                                 <Text style={styles.detail}>₹ {deliveryCharges}</Text>
//                             </View>
//                             <View style={styles.rowBetween}>
//                                 <Text>🧾 GST (5%):</Text>
//                                 <Text style={styles.detail}>₹ {gst.toFixed(2)}</Text>
//                             </View>

//                             <View style={styles.rowBetween}>
//                                 <Text>💰 Product Total:</Text>
//                                 <Text style={styles.detail}>
//                                     ₹ {order.products.reduce((sum, p) => sum + (p.product?.productPrice || 0) * (p.quantity || 0), 0)}
//                                 </Text>
//                             </View>
//                             <View style={styles.rowBetween}>
//                                 <Text>💰 Subtotal Products:</Text>
//                                 <Text style={styles.detail}>₹ {subtotal}</Text>
//                             </View>
//                             <View style={{ borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "grey", marginVertical: 8 }} />

//                             <View style={styles.rowBetween}>
//                                 <Text style={{ fontSize: 16, fontWeight: "bold" }}>✅ Final Price:</Text>
//                                 <Text style={{ fontSize: 16, fontWeight: "bold", color: "green" }}>₹ {order.amount}</Text>
//                             </View>
//                         </View>

//                         <View style={{ borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "grey", marginVertical: 10 }} />
//                         <Text style={{ fontSize: 16, fontWeight: "bold", paddingHorizontal: 10 }}>Payment Method</Text>
//                         <Text style={{ paddingHorizontal: 10 }}>{order.paymentMethod || "Online Payment"}</Text>
//                     </View>
//                 </View>

//                 <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
//                     <Button
//                         onPress={() => navigation.navigate("homescreen")}
//                         mode="outlined"
//                         style={{ backgroundColor: "green", alignItems: "center", borderRadius: 8, width: "100%" }}
//                         textColor="white"
//                         contentStyle={{ height: 38 }}
//                         labelStyle={{ fontSize: 16 }}
//                     >
//                         Order Again
//                     </Button>
//                 </View>
//             </ScrollView>
//         </View>
//     );
// };

// export default OrderDetail;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#fff",
//     },
//     text: {
//         fontSize: 18,
//         color: "#333",
//     },
//     title: {
//         flexDirection: "row",
//         gap: 10,
//         alignItems: "center",
//     },
//     line: {
//         width: "100%",
//         height: 1,
//         backgroundColor: "green",
//         marginVertical: 10,
//     },
//     card: {
//         flexDirection: "row",
//         alignItems: "center",
//         marginBottom: 10,
//     },
//     image: {
//         width: 110,
//         height: 80,
//         borderRadius: 10,
//         marginRight: 15,
//     },
//     info: {
//         flex: 1,
//         marginLeft: 15,
//     },
//     name: {
//         fontSize: 16,
//         fontWeight: "bold",
//         marginBottom: 4,
//     },
//     price: {
//         fontSize: 14,
//         color: "green",
//         marginBottom: 2,
//     },
//     qty: {
//         fontSize: 14,
//         color: "#555",
//     },
//     detail: {
//         fontSize: 14,
//         marginBottom: 4,
//         color: "#444",
//     },
//     rowBetween: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "flex-start",
//         marginBottom: 4,
//     },
// });



// import React, { useEffect, useMemo } from "react";
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     FlatList,
//     ScrollView,
//     Image,
//     Dimensions,
// } from "react-native";
// import { Appbar, Button, Icon } from "react-native-paper";
// import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
// import { useNavigation } from "expo-router";
// import Toast from "react-native-toast-message";
// import { useCancelOrderMutation } from "../../redux/apis/order.api";
// import { useSelector } from "react-redux";

// const { width } = Dimensions.get("window");

// const OrderDetail = ({ route }) => {
//     const { order } = route.params || {};
//     const { userId } = useSelector((s) => s.auth);
//     const navigation = useNavigation();
//     const [cancelOrder, { isLoading: cancelling, isSuccess, isError, error }] = useCancelOrderMutation();

//     // Normalize products to always be an array of { product, quantity }
//     const products = useMemo(() => {
//         if (!order) return [];
//         if (Array.isArray(order.products) && order.products.length) {
//             return order.products.map((p) => ({
//                 product: p?.product ?? p,
//                 quantity: Number(p?.quantity ?? 0),
//             }));
//         }
//         if (order.product) {
//             return [
//                 {
//                     product: order.product,
//                     quantity: Number(order.quantity ?? order.product?.quantity ?? 1),
//                 },
//             ];
//         }
//         return [];
//     }, [order]);

//     // Totals and derived values
//     const totalQuantity = products.reduce((s, p) => s + Number(p.quantity ?? 0), 0);
//     const productsTotal = products.reduce(
//         (s, p) => s + Number(p.product?.productPrice ?? 0) * Number(p.quantity ?? 0),
//         0
//     );
//     const deliveryCharges = Number(order?.deliveryCharges ?? 20);
//     const subtotal = Number(order?.amount ?? productsTotal);
//     const gst = subtotal * 0.05;
//     const finalPriceDisplay = Number(order?.amount ?? productsTotal + deliveryCharges);

//     useEffect(() => {
//         if (isSuccess) {
//             Toast.show({ type: "success", text1: "Order cancelled successfully!" });
//             navigation.navigate("order");
//         }
//         if (isError) {
//             Toast.show({
//                 type: "error",
//                 text1: "Failed to cancel order",
//                 text2: error?.data?.message || "Something went wrong",
//             });
//         }
//     }, [isSuccess, isError, error]);

//     const renderProduct = ({ item }) => (
//         <View style={styles.productRow}>
//             <Image source={{ uri: item.product?.productImage }} style={styles.productImage} />
//             <View style={styles.productTextWrap}>
//                 <Text style={styles.productName}>{item.product?.productName}</Text>
//                 <Text style={styles.productPrice}>₹ {item.product?.productPrice}</Text>
//                 <Text style={styles.productQty}>Quantity : {item.quantity}Kg</Text>
//             </View>
//         </View>
//     );

//     if (!order) {
//         return (
//             <View style={styles.center}>
//                 <Text>No order data</Text>
//             </View>
//         );
//     }

//     return (
//         <View style={styles.screen}>
//             <Appbar.Header style={styles.appbar}>
//                 <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
//                     <MaterialCommunityIcons name="chevron-left" size={24} color="#333" />
//                 </TouchableOpacity>
//                 <Appbar.Content title="Orders" titleStyle={styles.appbarTitle} />
//                 <Button
//                     mode="contained"
//                     onPress={() => cancelOrder({ orderId: order._id })}
//                     disabled={cancelling}
//                     labelStyle={{ color: "white" }}
//                     contentStyle={{ height: 36 }}
//                     style={styles.cancelBtn}
//                 >
//                     Cancel
//                 </Button>
//             </Appbar.Header>

//             <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
//                 {/* Status Card */}
//                 <View style={styles.statusCard}>
//                     <View style={styles.statusLeft}>
//                         <View style={styles.statusIcon}>
//                             <MaterialCommunityIcons name="clock-outline" size={20} color="#3b8b4a" />
//                         </View>
//                         <View style={{ marginLeft: 10 }}>
//                             <Text style={styles.statusTitle}>{(order.status || "Order In Process").replace(/^\w/, (c) => c.toUpperCase())}</Text>
//                             <Text style={styles.statusSubtitle}>{products.length} items in order</Text>
//                         </View>
//                     </View>
//                 </View>

//                 {/* Products Card */}
//                 <View style={styles.productsContainer}>
//                     <View style={styles.productsInner}>
//                         <Text style={styles.productsHeader}>{products.length} items in order</Text>

//                         <View style={styles.whiteBox}>
//                             <FlatList
//                                 data={products}
//                                 renderItem={renderProduct}
//                                 keyExtractor={(_, idx) => idx.toString()}
//                                 scrollEnabled={false}
//                                 showsVerticalScrollIndicator={false}
//                             />
//                         </View>
//                     </View>
//                 </View>

//                 {/* Bill Summary */}
//                 <View style={styles.summaryContainer}>
//                     <View style={styles.summaryHeader}>
//                         <View style={styles.summaryLeft}>
//                             <View style={styles.summaryIcon}>
//                                 <MaterialCommunityIcons name="check-circle-outline" size={20} color="#3b8b4a" />
//                             </View>
//                             <Text style={styles.summaryTitle}>Bill Summary</Text>
//                         </View>
//                     </View>

//                     <View style={styles.summaryBox}>
//                         <View style={styles.summaryRow}>
//                             <Text style={styles.summaryLabel}>Total Item :</Text>
//                             <Text style={styles.summaryValue}>{products.length}</Text>
//                         </View>

//                         <View style={styles.summaryRow}>
//                             <Text style={styles.summaryLabel}>Weight :</Text>
//                             <Text style={styles.summaryValue}>{totalQuantity}Kg</Text>
//                         </View>

//                         <View style={styles.summaryRow}>
//                             <Text style={styles.summaryLabel}>Delivery Charges</Text>
//                             <Text style={styles.summaryValue}>Rs.{deliveryCharges}</Text>
//                         </View>

//                         <View style={styles.summaryRow}>
//                             <Text style={[styles.summaryLabel, { fontWeight: "700" }]}>Total Price :</Text>
//                             <Text style={[styles.summaryValue, { fontWeight: "700", color: "#2e8b57" }]}>Rs.{finalPriceDisplay.toFixed(2)}</Text>
//                         </View>

//                         <View style={styles.hairline} />

//                         <Text style={styles.paymentLabel}>Payment Method</Text>
//                         <Text style={styles.paymentValue}>{order.paymentMethod || "Online Payment"}</Text>
//                     </View>
//                 </View>

//                 {/* Order Again button */}
//                 <View style={styles.footerBtnWrap}>
//                     <Button
//                         mode="contained"
//                         onPress={() => navigation.navigate("homescreen")}
//                         contentStyle={styles.orderAgainBtnContent}
//                         style={styles.orderAgainBtn}
//                         labelStyle={{ color: "white", fontSize: 16 }}
//                     >
//                         Order Again
//                     </Button>
//                 </View>
//             </ScrollView>
//         </View>
//     );
// };

// export default OrderDetail;

// const styles = StyleSheet.create({
//     screen: { flex: 1, backgroundColor: "#fff" },
//     appbar: { elevation: 0, backgroundColor: "#fff" },
//     backBtn: { paddingHorizontal: 8 },
//     appbarTitle: { fontSize: 16, fontWeight: "600" },
//     cancelBtn: { backgroundColor: "#e22f29ff", marginRight: 8, borderRadius: 8 },

//     container: { padding: 12, paddingBottom: 36 },

//     /* Status */
//     statusCard: {
//         backgroundColor: "#f3fff2",
//         borderRadius: 10,
//         padding: 12,
//         marginBottom: 12,
//         borderWidth: 1,
//         borderColor: "#eef7ee",
//     },
//     statusLeft: { flexDirection: "row", alignItems: "center" },
//     statusIcon: {
//         width: 38,
//         height: 38,
//         borderRadius: 8,
//         backgroundColor: "#eaf6ea",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     statusTitle: { fontSize: 16, fontWeight: "700" },
//     statusSubtitle: { fontSize: 12, color: "#777" },

//     /* Products */
//     productsContainer: {
//         marginBottom: 12,
//     },
//     productsInner: {
//         borderRadius: 10,
//         overflow: "hidden",
//     },
//     productsHeader: {
//         fontSize: 13,
//         color: "#666",
//         marginBottom: 8,
//         marginLeft: 6,
//     },
//     whiteBox: {
//         backgroundColor: "#fff",
//         padding: 10,
//         borderRadius: 8,
//         borderWidth: 1,
//         borderColor: "#eee",
//     },
//     productRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         paddingVertical: 8,
//         borderBottomColor: "#f0f0f0",
//         borderBottomWidth: StyleSheet.hairlineWidth,
//     },
//     productImage: { width: 58, height: 58, borderRadius: 8, marginRight: 12 },
//     productTextWrap: { flex: 1 },
//     productName: { fontSize: 14, fontWeight: "700" },
//     productPrice: { fontSize: 12, color: "#999", marginTop: 6 },
//     productQty: { fontSize: 12, color: "#999", marginTop: 4 },

//     /* Summary */
//     summaryContainer: { marginBottom: 12 },
//     summaryHeader: { flexDirection: "row", alignItems: "center", paddingVertical: 6 },
//     summaryLeft: { flexDirection: "row", alignItems: "center" },
//     summaryIcon: { marginRight: 8 },
//     summaryTitle: { fontSize: 15, fontWeight: "700" },
//     summaryBox: {
//         backgroundColor: "#fafafa",
//         borderRadius: 8,
//         padding: 12,
//         borderWidth: 1,
//         borderColor: "#eee",
//         marginTop: 8,
//     },
//     summaryRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 6 },
//     summaryLabel: { color: "#666" },
//     summaryValue: { color: "#333" },
//     hairline: { height: 1, backgroundColor: "#eaeaea", marginVertical: 8 },

//     paymentLabel: { color: "#777", marginTop: 6 },
//     paymentValue: { color: "#888", marginTop: 4 },

//     /* Footer button */
//     footerBtnWrap: { paddingHorizontal: 6, paddingTop: 6 },
//     orderAgainBtn: { backgroundColor: "#57883C", borderRadius: 8 },
//     orderAgainBtnContent: { height: 48 },

//     center: { flex: 1, justifyContent: "center", alignItems: "center" },
// });



// import React, { useEffect, useMemo } from "react";
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, } from "react-native";
// import { Appbar, Button, Icon } from "react-native-paper";
// import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
// import { useNavigation } from "expo-router";
// import Toast from "react-native-toast-message";
// import { useCancelOrderMutation } from "../../redux/apis/order.api";
// import { useSelector } from "react-redux";

// const { width } = Dimensions.get("window");

// const OrderDetail = ({ route }) => {
//     const { order } = route.params || {};
//     const { userId } = useSelector((s) => s.auth);
//     const navigation = useNavigation();
//     const [cancelOrder, { isLoading: cancelling, isSuccess, isError, error }] = useCancelOrderMutation();

//     // Normalize products to always be an array of { product, quantity }
//     const products = useMemo(() => {
//         if (!order) return [];
//         if (Array.isArray(order.products) && order.products.length) {
//             return order.products.map((p) => ({
//                 product: p?.product ?? p, // if backend returns { product: {...}, quantity }
//                 quantity: Number(p?.quantity ?? 0),
//             }));
//         }
//         if (order.product) {
//             return [
//                 {
//                     product: order.product,
//                     quantity: Number(order.quantity ?? order.product?.quantity ?? 1),
//                 },
//             ];
//         }
//         return [];
//     }, [order]);

//     // Totals and derived values
//     const totalQuantity = products.reduce((s, p) => s + Number(p.quantity ?? 0), 0);
//     const productsTotal = products.reduce(
//         (s, p) => s + Number(p.product?.productPrice ?? 0) * Number(p.quantity ?? 0),
//         0
//     );
//     const deliveryCharges = Number(order?.deliveryCharges ?? 20);
//     const subtotal = Number(order?.amount ?? productsTotal);
//     const gst = subtotal * 0.05;
//     const finalPriceDisplay = Number(order?.amount ?? productsTotal + deliveryCharges);

//     useEffect(() => {
//         if (isSuccess) {
//             Toast.show({ type: "success", text1: "Order cancelled successfully!" });
//             navigation.navigate("order");
//         }
//         if (isError) {
//             Toast.show({
//                 type: "error",
//                 text1: "Failed to cancel order",
//                 text2: error?.data?.message || "Something went wrong",
//             });
//         }
//     }, [isSuccess, isError, error]);

//     if (!order) {
//         return (
//             <View style={styles.center}>
//                 <Text>No order data</Text>
//             </View>
//         );
//     }

//     // helper to safely get product fields with fallbacks
//     const getField = (product, field, fallback = "") => {
//         if (!product) return fallback;
//         if (typeof product === "string") return fallback; // if backend returned an id string
//         return product[field] ?? fallback;
//     };

//     return (
//         <View style={styles.screen}>
//             <Appbar.Header>
//                 <TouchableOpacity style={{ marginRight: 15, marginLeft: 10 }}>
//                     <MaterialCommunityIcons onPress={() => navigation.goBack()} name="less-than" size={24} color="black" />
//                 </TouchableOpacity>
//                 <Appbar.Content title="Order Details" />
//                 <Button
//                     mode="contained"
//                     onPress={() => cancelOrder({ orderId: order._id })}
//                     disabled={cancelling}
//                     labelStyle={{ color: "white" }}
//                     contentStyle={{ height: 36 }}
//                     style={styles.cancelBtn}
//                 >
//                     Cancel Order
//                 </Button>
//             </Appbar.Header>

//             <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
//                 {/* Status Card */}
//                 <View style={styles.statusCard}>
//                     <View style={styles.statusLeft}>
//                         <View style={styles.statusIcon}>
//                             <MaterialCommunityIcons name="clock-outline" size={20} color="#3b8b4a" />
//                         </View>
//                         <View style={{ marginLeft: 10 }}>
//                             <Text style={styles.statusTitle}>
//                                 {(order.status || "Order In Process").replace(/^\w/, (c) => c.toUpperCase())}
//                             </Text>
//                             <Text style={styles.statusSubtitle}>{products.length} items in order</Text>
//                         </View>
//                     </View>
//                 </View>

//                 {/* Products Card */}
//                 <View style={styles.productsContainer}>
//                     <View style={styles.productsInner}>
//                         <Text style={styles.productsHeader}>{products.length} items in order</Text>

//                         <View style={styles.whiteBox}>
//                             {/* <-- replaced FlatList with map to ensure every item renders correctly inside ScrollView --> */}
//                             {products.map((item, idx) => {
//                                 const prod = item.product;
//                                 const imageUri = getField(prod, "productImage", "https://via.placeholder.com/80");
//                                 const name = getField(prod, "productName", "Product");
//                                 const price = getField(prod, "productPrice", "");
//                                 const qty = item.quantity ?? 0;

//                                 return (
//                                     <View key={idx.toString()} style={styles.productRow}>
//                                         <Image source={{ uri: imageUri }} style={styles.productImage} />
//                                         <View style={styles.productTextWrap}>
//                                             <Text style={styles.productName}>{name}</Text>
//                                             <Text style={styles.productPrice}>₹ {price}</Text>
//                                             <Text style={styles.productQty}>Quantity : {qty}Kg</Text>
//                                         </View>
//                                     </View>
//                                 );
//                             })}
//                         </View>
//                     </View>
//                 </View>

//                 {/* Bill Summary */}
//                 <View style={styles.summaryContainer}>
//                     <View style={styles.summaryHeader}>
//                         <View style={styles.summaryLeft}>
//                             <View style={styles.summaryIcon}>
//                                 <MaterialCommunityIcons name="check-circle-outline" size={20} color="#3b8b4a" />
//                             </View>
//                             <Text style={styles.summaryTitle}>Bill Summary</Text>
//                         </View>
//                     </View>

//                     <View style={styles.summaryBox}>
//                         <View style={styles.summaryRow}>
//                             <Text style={styles.summaryLabel}>Total Item :</Text>
//                             <Text style={styles.summaryValue}>{products.length}</Text>
//                         </View>

//                         <View style={styles.summaryRow}>
//                             <Text style={styles.summaryLabel}>Weight :</Text>
//                             <Text style={styles.summaryValue}>{totalQuantity}Kg</Text>
//                         </View>

//                         <View style={styles.summaryRow}>
//                             <Text style={styles.summaryLabel}>Delivery Charges</Text>
//                             <Text style={styles.summaryValue}>Rs.{deliveryCharges}</Text>
//                         </View>

//                         <View style={styles.summaryRow}>
//                             <Text style={[styles.summaryLabel, { fontWeight: "700" }]}>Total Price :</Text>
//                             <Text style={[styles.summaryValue, { fontWeight: "700", color: "#2e8b57" }]}>Rs.{finalPriceDisplay.toFixed(2)}</Text>
//                         </View>

//                         <View style={styles.hairline} />

//                         <Text style={styles.paymentLabel}>Payment Method</Text>
//                         <Text style={styles.paymentValue}>{order.paymentMethod || "Online Payment"}</Text>
//                     </View>
//                 </View>

//                 {/* Order Again button */}
//                 <View style={styles.footerBtnWrap}>
//                     <Button
//                         mode="contained"
//                         onPress={() => navigation.navigate("homescreen")}
//                         contentStyle={styles.orderAgainBtnContent}
//                         style={styles.orderAgainBtn}
//                         labelStyle={{ color: "white", fontSize: 16 }}
//                     >
//                         Order Again
//                     </Button>
//                 </View>
//             </ScrollView>
//         </View >
//     );
// };

// export default OrderDetail;

// const styles = StyleSheet.create({
//     screen: { flex: 1, backgroundColor: "#fff" },
//     appbar: { elevation: 0, backgroundColor: "#fff" },
//     backBtn: { paddingHorizontal: 8 },
//     appbarTitle: { fontSize: 16, fontWeight: "600" },
//     cancelBtn: { backgroundColor: "#e22f29ff", marginRight: 8, borderRadius: 8 },

//     container: { padding: 12, paddingBottom: 36 },

//     /* Status */
//     statusCard: {
//         backgroundColor: "#f3fff2",
//         borderRadius: 10,
//         padding: 12,
//         marginBottom: 12,
//         borderWidth: 1,
//         borderColor: "#eef7ee",
//     },
//     statusLeft: { flexDirection: "row", alignItems: "center" },
//     statusIcon: {
//         width: 38,
//         height: 38,
//         borderRadius: 8,
//         backgroundColor: "#eaf6ea",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     statusTitle: { fontSize: 16, fontWeight: "700" },
//     statusSubtitle: { fontSize: 12, color: "#777" },

//     /* Products */
//     productsContainer: {
//         marginBottom: 12,
//     },
//     productsInner: {
//         borderRadius: 10,
//         overflow: "hidden",
//     },
//     productsHeader: {
//         fontSize: 13,
//         color: "#666",
//         marginBottom: 8,
//         marginLeft: 6,
//     },
//     whiteBox: {
//         backgroundColor: "#fff",
//         padding: 10,
//         borderRadius: 8,
//         borderWidth: 1,
//         borderColor: "#eee",
//     },
//     productRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         paddingVertical: 8,
//         borderBottomColor: "#f0f0f0",
//         borderBottomWidth: StyleSheet.hairlineWidth,
//     },
//     productImage: { width: 58, height: 58, borderRadius: 8, marginRight: 12 },
//     productTextWrap: { flex: 1 },
//     productName: { fontSize: 14, fontWeight: "700" },
//     productPrice: { fontSize: 12, color: "#999", marginTop: 6 },
//     productQty: { fontSize: 12, color: "#999", marginTop: 4 },

//     /* Summary */
//     summaryContainer: { marginBottom: 12 },
//     summaryHeader: { flexDirection: "row", alignItems: "center", paddingVertical: 6 },
//     summaryLeft: { flexDirection: "row", alignItems: "center" },
//     summaryIcon: { marginRight: 8 },
//     summaryTitle: { fontSize: 15, fontWeight: "700" },
//     summaryBox: {
//         backgroundColor: "#fafafa",
//         borderRadius: 8,
//         padding: 12,
//         borderWidth: 1,
//         borderColor: "#eee",
//         marginTop: 8,
//     },
//     summaryRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 6 },
//     summaryLabel: { color: "#666" },
//     summaryValue: { color: "#333" },
//     hairline: { height: 1, backgroundColor: "#eaeaea", marginVertical: 8 },

//     paymentLabel: { color: "#777", marginTop: 6 },
//     paymentValue: { color: "#888", marginTop: 4 },

//     /* Footer button */
//     footerBtnWrap: { paddingHorizontal: 6, paddingTop: 6 },
//     orderAgainBtn: { backgroundColor: "#57883C", borderRadius: 8 },
//     orderAgainBtnContent: { height: 48 },

//     center: { flex: 1, justifyContent: "center", alignItems: "center" },
// });












// import React, { useEffect, useMemo } from "react";
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     ScrollView,
//     Image,
//     Dimensions,
// } from "react-native";
// import { Appbar, Button } from "react-native-paper";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
// import { useNavigation } from "expo-router";
// import Toast from "react-native-toast-message";
// import { useCancelOrderMutation } from "../../redux/apis/order.api";
// import { useSelector } from "react-redux";

// const OrderDetail = ({ route }) => {
//     const { order } = route.params || {};
//     const { userId } = useSelector((s) => s.auth);
//     const navigation = useNavigation();

//     const [cancelOrder, { isLoading: cancelling, isSuccess, isError, error }] =
//         useCancelOrderMutation();

//     const products = useMemo(() => {
//         if (!order) return [];
//         if (Array.isArray(order.products) && order.products.length) {
//             return order.products.map((p) => ({
//                 product: p?.product ?? p,
//                 quantity: Number(p?.quantity ?? 0),
//             }));
//         }
//         if (order.product) {
//             return [
//                 {
//                     product: order.product,
//                     quantity: Number(order.quantity ?? order.product?.quantity ?? 1),
//                 },
//             ];
//         }
//         return [];
//     }, [order]);

//     const totalQuantity = products.reduce((s, p) => s + Number(p.quantity ?? 0), 0);
//     const productsTotal = products.reduce(
//         (s, p) =>
//             s + Number(p.product?.productPrice ?? 0) * Number(p.quantity ?? 0),
//         0
//     );
//     const deliveryCharges = Number(order?.deliveryCharges ?? 20);
//     const finalPriceDisplay = Number(order?.amount ?? productsTotal + deliveryCharges);

//     useEffect(() => {
//         if (isSuccess) {
//             Toast.show({
//                 type: "success",
//                 text1: "Order cancelled successfully!",
//             });
//             navigation.navigate("order");
//         }
//         if (isError) {
//             Toast.show({
//                 type: "error",
//                 text1: "Failed to cancel order",
//                 text2: error?.data?.message || "Something went wrong",
//             });
//         }
//     }, [isSuccess, isError, error]);

//     if (!order) {
//         return (
//             <View style={styles.center}>
//                 <Text>No order data</Text>
//             </View>
//         );
//     }

//     const getField = (product, field, fallback = "") => {
//         if (!product || typeof product === "string") return fallback;
//         return product[field] ?? fallback;
//     };

//     return (
//         <View style={styles.screen}>
//             <Appbar.Header style={styles.appbar}>
//                 <TouchableOpacity style={{ marginRight: 15, marginLeft: 10 }}>
//                     <MaterialCommunityIcons
//                         onPress={() => navigation.goBack()}
//                         name="chevron-left"
//                         size={28}
//                         color="black"
//                     />
//                 </TouchableOpacity>
//                 <Appbar.Content title="Order Details" />
//                 <Button
//                     mode="contained"
//                     onPress={() => cancelOrder({ orderId: order._id })}
//                     disabled={cancelling}
//                     labelStyle={{ color: "white" }}
//                     contentStyle={{ height: 36 }}
//                     style={styles.cancelBtn}
//                 >
//                     Cancel Order
//                 </Button>
//             </Appbar.Header>

//             <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

//                 {/* CARD 1: Status + Products */}
//                 <View style={styles.card}>
//                     {/* Status Section */}
//                     <View style={styles.statusSection}>
//                         <View style={styles.statusIcon}>
//                             <MaterialCommunityIcons
//                                 name="clock-outline"
//                                 size={20}
//                                 color="#3b8b4a"
//                             />
//                         </View>
//                         <View style={{ marginLeft: 10 }}>
//                             <Text style={styles.statusTitle}>
//                                 {(order.status || "Order In Process")}
//                             </Text>
//                             <Text style={styles.statusSubtitle}>
//                                 {products.length} items in order
//                             </Text>
//                         </View>
//                     </View>

//                     {/* Product List */}
//                     {products.map((item, idx) => {
//                         const prod = item.product;
//                         const imageUri = getField(prod, "productImage", "https://via.placeholder.com/80");
//                         const name = getField(prod, "productName", "Product");
//                         const price = getField(prod, "productPrice", "0");
//                         const qty = item.quantity ?? 0;

//                         return (
//                             <View key={idx.toString()} style={styles.productRow}>
//                                 <Image source={{ uri: imageUri }} style={styles.productImage} />
//                                 <View style={styles.productTextWrap}>
//                                     <Text style={styles.productName}>{name}</Text>
//                                     <Text style={styles.productPrice}>Rs.{price}</Text>
//                                     <Text style={styles.productQty}>Quantity: {qty}Kg</Text>
//                                 </View>
//                             </View>
//                         );
//                     })}
//                 </View>

//                 {/* CARD 2: Bill Summary */}
//                 <View style={styles.card}>
//                     <Text style={styles.summaryTitle}>Bill Summary</Text>

//                     <View style={styles.summaryRow}>
//                         <Text style={styles.summaryLabel}>Total Item :</Text>
//                         <Text style={styles.summaryValue}>{products.length}</Text>
//                     </View>
//                     <View style={styles.summaryRow}>
//                         <Text style={styles.summaryLabel}>Weight :</Text>
//                         <Text style={styles.summaryValue}>{totalQuantity}Kg</Text>
//                     </View>
//                     <View style={styles.summaryRow}>
//                         <Text style={styles.summaryLabel}>Delivery Charges</Text>
//                         <Text style={styles.summaryValue}>Rs.{deliveryCharges}</Text>
//                     </View>
//                     <View style={styles.summaryRow}>
//                         <Text style={[styles.summaryLabel, { fontWeight: "700" }]}>
//                             Total Price :
//                         </Text>
//                         <Text style={[styles.summaryValue, { fontWeight: "700", color: "#2e8b57" }]}>
//                             Rs.{finalPriceDisplay % 1 === 0 ? finalPriceDisplay : finalPriceDisplay.toFixed(2)}
//                         </Text>
//                     </View>

//                     <View style={styles.hairline} />
//                     <Text style={styles.paymentLabel}>Payment Method</Text>
//                     <Text style={styles.paymentValue}>{order.paymentMethod || "Online Payment"}</Text>
//                 </View>

//                 {/* Order Again Button */}
//                 <View style={styles.footerBtnWrap}>
//                     <Button
//                         mode="contained"
//                         onPress={() => navigation.navigate("homescreen")}
//                         contentStyle={styles.orderAgainBtnContent}
//                         style={styles.orderAgainBtn}
//                         labelStyle={{ color: "white", fontSize: 16 }}
//                     >
//                         Order Again
//                     </Button>
//                 </View>
//             </ScrollView>
//         </View>
//     );
// };

// export default OrderDetail;

// const styles = StyleSheet.create({
//     screen: { flex: 1, backgroundColor: "#fff" },
//     appbar: { elevation: 0, backgroundColor: "#fff" },
//     cancelBtn: { backgroundColor: "#e22f29", marginRight: 8, borderRadius: 8 },
//     container: { padding: 12, paddingBottom: 36 },

//     card: {
//         backgroundColor: "#f9f9f9",
//         borderRadius: 12,
//         padding: 14,
//         marginBottom: 16,
//         borderWidth: 1,
//         borderColor: "#eee",
//         shadowColor: "#000",
//         shadowOffset: { width: 0, height: 1 },
//         shadowOpacity: 0.1,
//         shadowRadius: 3,
//         elevation: 2,
//     },

//     // Status
//     statusSection: {
//         flexDirection: "row",
//         alignItems: "center",
//         marginBottom: 12,
//     },
//     statusIcon: {
//         width: 38,
//         height: 38,
//         borderRadius: 8,
//         backgroundColor: "#eaf6ea",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     statusTitle: { fontSize: 16, fontWeight: "700", color: "#333" },
//     statusSubtitle: { fontSize: 13, color: "#777", marginTop: 2 },

//     // Product Row
//     productRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         paddingVertical: 10,
//         borderBottomWidth: StyleSheet.hairlineWidth,
//         borderBottomColor: "#ddd",
//     },
//     productImage: { width: 58, height: 58, borderRadius: 10, marginRight: 12 },
//     productTextWrap: { flex: 1 },
//     productName: { fontSize: 15, fontWeight: "700", color: "#333" },
//     productPrice: { fontSize: 13, color: "#666", marginTop: 4 },
//     productQty: { fontSize: 13, color: "#666", marginTop: 2 },

//     // Summary
//     summaryTitle: { fontSize: 16, fontWeight: "700", marginBottom: 12 },
//     summaryRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         marginVertical: 6,
//     },
//     summaryLabel: { fontSize: 14, color: "#666" },
//     summaryValue: { fontSize: 14, color: "#333" },
//     hairline: { height: 1, backgroundColor: "#eaeaea", marginVertical: 10 },
//     paymentLabel: { fontSize: 14, color: "#777" },
//     paymentValue: { fontSize: 14, color: "#888", marginTop: 4 },

//     // Button
//     footerBtnWrap: { paddingHorizontal: 6, paddingTop: 6 },
//     orderAgainBtn: { backgroundColor: "#57883C", borderRadius: 8 },
//     orderAgainBtnContent: { height: 48 },

//     // Empty State
//     center: { flex: 1, justifyContent: "center", alignItems: "center" },
// });




import React, { useEffect, useMemo } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Image,
} from "react-native";
import { Appbar, Button } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import Toast from "react-native-toast-message";
import { useCancelOrderMutation } from "../../redux/apis/order.api";
import { useSelector } from "react-redux";

const OrderDetail = ({ route }) => {
    const { order } = route.params || {};
    const { userId } = useSelector((s) => s.auth);
    const navigation = useNavigation();

    const [
        cancelOrder,
        { isLoading: cancelling, isSuccess, isError, error },
    ] = useCancelOrderMutation();

    const products = useMemo(() => {
        if (!order) return [];
        if (Array.isArray(order.products) && order.products.length) {
            return order.products.map((p) => ({
                product: p?.product ?? p,
                quantity: Number(p?.quantity ?? 0),
            }));
        }
        if (order.product) {
            return [
                {
                    product: order.product,
                    quantity: Number(order.quantity ?? order.product?.quantity ?? 1),
                },
            ];
        }
        return [];
    }, [order]);

    const totalQuantity = products.reduce((s, p) => s + Number(p.quantity ?? 0), 0);
    const productsTotal = products.reduce(
        (s, p) => s + Number(p.product?.productPrice ?? 0) * Number(p.quantity ?? 0),
        0
    );
    const deliveryCharges = Number(order?.deliveryCharges ?? 20);
    const finalPriceDisplay = Number(order?.amount ?? productsTotal + deliveryCharges);

    useEffect(() => {
        if (isSuccess) {
            Toast.show({
                type: "success",
                text1: "Order cancelled successfully!",
            });
            navigation.navigate("order");
        }
        if (isError) {
            Toast.show({
                type: "error",
                text1: "Failed to cancel order",
                text2: error?.data?.message || "Something went wrong",
            });
        }
    }, [isSuccess, isError, error]);

    if (!order) {
        return (
            <View style={styles.center}>
                <Text>No order data</Text>
            </View>
        );
    }

    const getField = (product, field, fallback = "") => {
        if (!product || typeof product === "string") return fallback;
        return product[field] ?? fallback;
    };

    return (
        <View style={styles.screen}>
            {/* Appbar */}
            <Appbar.Header style={styles.appbar}>
                <TouchableOpacity style={{ marginRight: 15, marginLeft: 10 }}>
                    <MaterialCommunityIcons
                        onPress={() => navigation.goBack()}
                        name="chevron-left"
                        size={28}
                        color="black"
                    />
                </TouchableOpacity>
                <Appbar.Content title="Order Details" />
                <Button
                    mode="contained"
                    onPress={() => cancelOrder({ orderId: order._id })}
                    disabled={cancelling}
                    labelStyle={{ color: "white" }}
                    contentStyle={{ height: 36 }}
                    style={styles.cancelBtn}
                >
                    Cancel Order
                </Button>
            </Appbar.Header>

            {/* Body container with scroll and fixed button */}
            <View style={styles.bodyContainer}>
                <ScrollView
                    contentContainerStyle={styles.container}
                    showsVerticalScrollIndicator={false}
                >
                    {/* CARD 1: Status + Products */}
                    <View style={styles.card}>
                        {/* Status Row */}
                        <View style={styles.statusRow}>
                            <View style={styles.statusIcon}>
                                <MaterialCommunityIcons
                                    name="clock-outline"
                                    size={20}
                                    color="#3b8b4a"
                                />
                            </View>
                            <View style={{ marginLeft: 10 }}>
                                <Text style={styles.statusTitle}>
                                    {order.status || "Order In Process"}
                                </Text>
                                <Text style={styles.statusSubtitle}>
                                    {products.length} items in order
                                </Text>
                            </View>
                        </View>

                        {/* Product Rows */}
                        {products.map((item, idx) => {
                            const prod = item.product;
                            const imageUri = getField(prod, "productImage", "https://via.placeholder.com/80");
                            const name = getField(prod, "productName", "Product");
                            const price = getField(prod, "productPrice", "0");
                            const qty = item.quantity ?? 0;

                            return (
                                <View key={idx.toString()} style={styles.productRow}>
                                    <Image source={{ uri: imageUri }} style={styles.productImage} />
                                    <View style={styles.productTextWrap}>
                                        <Text style={styles.productName}>{name}</Text>
                                        <Text style={styles.productPrice}>Rs.{price}</Text>
                                        <Text style={styles.productQty}>Quantity : {qty}Kg</Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>

                    {/* CARD 2: Bill Summary */}
                    <View style={styles.card}>
                        <View style={styles.summaryTitleRow}>
                            <View style={styles.summaryIconBox}>
                                <MaterialCommunityIcons
                                    name="check-circle-outline"
                                    size={20}
                                    color="#3b8b4a"
                                />
                            </View>
                            <Text style={styles.summaryTitle}>Bill Summary</Text>
                        </View>

                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Total Item :</Text>
                            <Text style={styles.summaryValue}>{products.length}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Weight :</Text>
                            <Text style={styles.summaryValue}>{totalQuantity}Kg</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Delivery Charges</Text>
                            <Text style={styles.summaryValue}>Rs.{deliveryCharges}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={[styles.summaryLabel, { fontWeight: "600" }]}>
                                Total Price :
                            </Text>
                            <Text
                                style={styles.summaryValue}
                            >
                                Rs.
                                {finalPriceDisplay % 1 === 0
                                    ? finalPriceDisplay
                                    : finalPriceDisplay.toFixed(2)}
                            </Text>
                        </View>

                        <View style={styles.hairline} />

                        <Text style={styles.paymentLabel}>Payment Method</Text>
                        <Text style={styles.paymentValue}>
                            {order.paymentMethod || "Online Payment"}
                        </Text>
                    </View>
                </ScrollView>

                {/* Fixed Bottom Button */}
                <View style={styles.footerBtnWrap}>
                    <Button
                        mode="contained"
                        onPress={() => navigation.navigate("homescreen")}
                        contentStyle={styles.orderAgainBtnContent}
                        style={styles.orderAgainBtn}
                        labelStyle={{ color: "white", fontSize: 16 }}
                    >
                        Order Again
                    </Button>
                </View>
            </View>
        </View>
    );
};

export default OrderDetail;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#fff",
    },
    appbar: {
        elevation: 0,
        backgroundColor: "#fff",
    },
    cancelBtn: {
        backgroundColor: "#e22f29",
        marginRight: 8,
        borderRadius: 8,
    },
    bodyContainer: {
        flex: 1,
        justifyContent: "space-between",
    },
    container: {
        padding: 14,
        paddingBottom: 120,
    },
    card: {
        backgroundColor: "#f9f9f9",
        borderRadius: 12,
        padding: 14,
        marginBottom: 16,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    statusRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
    },
    statusIcon: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: "#eaf6ea",
        justifyContent: "center",
        alignItems: "center",
    },
    statusTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#222",
    },
    statusSubtitle: {
        fontSize: 14,
        color: "#888",
        marginTop: 2,
    },
    productRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "#eee",
    },
    productImage: {
        width: 60,
        height: 60,
        borderRadius: 8,
        marginRight: 12,
    },
    productTextWrap: {
        flex: 1,
    },
    productName: {
        fontSize: 15,
        fontWeight: "700",
        color: "#333",
    },
    productPrice: {
        fontSize: 13,
        color: "#666",
        marginTop: 4,
    },
    productQty: {
        fontSize: 13,
        color: "#666",
        marginTop: 2,
    },
    summaryTitle: {
        fontSize: 17,
        fontWeight: "600",
    },
    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 6,
    },
    summaryTitleRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
    },
    summaryIconBox: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: "#eaf6ea",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
    },
    summaryLabel: {
        fontSize: 14,
        fontWeight: "600"
    },
    summaryValue: {
        fontSize: 14,
        color: "#333",
    },
    hairline: {
        height: 1,
        backgroundColor: "#eaeaea",
        marginVertical: 10,
    },
    paymentLabel: {
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 5
    },
    paymentValue: {
        fontSize: 14,
        color: "#888",
        marginTop: 4,
    },
    footerBtnWrap: {
        paddingHorizontal: 14,
        paddingVertical: 12,
    },
    orderAgainBtn: {
        backgroundColor: "#57883C",
        borderRadius: 8,
    },
    orderAgainBtnContent: {
        height: 48,
        justifyContent: "center",
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});
