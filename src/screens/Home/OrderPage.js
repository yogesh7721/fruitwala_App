import { Image, StyleSheet, Text, View, FlatList, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Appbar, Icon } from "react-native-paper";
import { useNavigation } from "expo-router";
import orderStyle from "../../style/home/order_style";
import { useGetAllOrdersQuery } from "../../redux/apis/order.api";
import { useSelector } from "react-redux";
import { useIsFocused } from "@react-navigation/native";

const OrderPage = () => {
    const { userId } = useSelector((state) => state.auth);
    const navigation = useNavigation();
    const { data: orders = [], isLoading, isError } = useGetAllOrdersQuery(userId);
    const isFocused = useIsFocused();

    const renderCard = ({ item }) => {
        const product = item.product;

        return (
            <View style={orderStyle.card}>
                <Image
                    source={{
                        uri: product?.productImage || "https://via.placeholder.com/100",
                    }}
                    style={orderStyle.image}
                />

                <View style={orderStyle.infoContainer}>
                    <Text style={orderStyle.name}>
                        {product?.productName || "Product"}
                    </Text>
                    <Text style={orderStyle.price}>₹{item.amount}</Text>
                    <Text style={orderStyle.qty}>
                        Quantity : {item.quantity || product?.quantity || 0}Kg
                    </Text>
                </View>

                <TouchableOpacity
                    style={orderStyle.statusContainer}
                    onPress={() => navigation.navigate("orderDetail", { order: item })}
                >
                    <Text style={orderStyle.statusText}>
                        {item.status || "Order In Process"}
                    </Text>
                    <Icon source="chevron-right" size={20} color="#000" />
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={orderStyle.container}>

            <Appbar.Header>
                <TouchableOpacity style={{ marginRight: 15, marginLeft: 10 }}>
                    <MaterialCommunityIcons
                        onPress={() => navigation.goBack()}
                        name="less-than"
                        size={24}
                        color="black"
                    />
                </TouchableOpacity>
                <Appbar.Content title="Orders" />
            </Appbar.Header>

            {isLoading ? (
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center", marginTop: 20 }}>
                    <Text>Loading orders...</Text>
                </View>
            ) : isError ? (
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center", marginTop: 20 }}>
                    <Text style={{ color: "red" }}>Failed to load orders</Text>
                </View>
            ) : orders.length === 0 ? (
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20, marginTop: 20 }}>
                    <MaterialCommunityIcons name="clipboard-text-off-outline" size={60} color="#888" />
                    <Text style={{ marginTop: 20, fontSize: 18, color: "#555" }}>
                        No orders available
                    </Text>
                    <Text style={{ marginTop: 8, fontSize: 14, color: "#999", textAlign: "center" }}>
                        You haven't placed any orders yet.
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={orders}
                    keyExtractor={(item) => item._id}
                    renderItem={renderCard}
                    contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 20 }}
                />
            )}
        </View>
    );
};


export default OrderPage;

const Styles = StyleSheet.create({});
