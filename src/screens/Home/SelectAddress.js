
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, RefreshControl, } from "react-native";
import { Appbar, Button, Card, Icon, RadioButton } from "react-native-paper";
import { useLazyGetAddressQuery } from "../../redux/apis/addressApi";
import { useSelector } from "react-redux";
import addressPanelStyle from "../../style/home/addressPanelStyle";
import { useNavigation } from "expo-router";

const SelectAddress = () => {
    const { userId } = useSelector((state) => state.auth);
    const [getAddress, { data, isFetching }] = useLazyGetAddressQuery();
    const [selectedAddress, setSelectedAddress] = useState(null);
    const navigation = useNavigation();

    useEffect(() => {
        if (userId) {
            getAddress(userId);
        }
    }, [userId, getAddress]);

    const onRefresh = async () => {
        if (userId) {
            getAddress(userId, true);
        }
    };

    const handleContinue = () => {
        if (selectedAddress) {
            const selected = data?.find((addr) => addr._id === selectedAddress);
            if (selected) {
                navigation.navigate("checkout", { address: selected });
            }
        }
    };

    const renderItem = ({ item }) => (
        <Card style={addressPanelStyle.card}>
            <View style={addressPanelStyle.row}>
                <RadioButton
                    value={item._id}
                    status={selectedAddress === item._id ? "checked" : "unchecked"}
                    onPress={() => setSelectedAddress(item._id)}
                    color="#4CAF50"
                />

                <View style={addressPanelStyle.addressText}>
                    <Text style={addressPanelStyle.nameText}>
                        {item.username}, {item.contactNo}
                    </Text>
                    <Text style={addressPanelStyle.addressLine}>
                        {item.flatOrBuilding}, {item.locality}
                    </Text>
                    <Text style={addressPanelStyle.addressLine}>
                        {item.city} - {item.pincode}
                    </Text>
                </View>
            </View>
        </Card>
    );

    return (
        <>
            <Appbar.Header>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Appbar.Action
                        onPress={() => navigation.goBack()} icon="chevron-left" size={34} />
                    <Text style={{ fontSize: 18, fontWeight: "600" }}>Select Address</Text>
                </View>
            </Appbar.Header>

            <FlatList
                data={data || []}
                keyExtractor={(item) => item._id}
                renderItem={renderItem}
                refreshControl={
                    <RefreshControl refreshing={isFetching} onRefresh={onRefresh} />
                }
                ListEmptyComponent={
                    !isFetching && (!data || data.length === 0) ? (
                        <View style={{ padding: 20, alignItems: "center" }}>
                            <Text>No addresses found</Text>
                        </View>
                    ) : null
                }
            />

            <View style={{ padding: 15 }}>
                <Button
                    mode="contained"
                    onPress={handleContinue}
                    disabled={!selectedAddress}
                    buttonColor="#4CAF50"
                    style={{ marginBottom: 10 }}
                >
                    Deliver to this Address
                </Button>

                <Button
                    mode="outlined"
                    onPress={() => navigation.navigate("addressScreen")}
                    textColor="#4CAF50"
                >
                    + Add New Address
                </Button>
            </View>
        </>
    );
};

export default SelectAddress;
