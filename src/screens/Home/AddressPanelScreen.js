

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, RefreshControl } from 'react-native';
import { Appbar, Button, IconButton, Card } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from 'expo-router';
import { useDeleteAddressMutation, useLazyGetAddressQuery, useUpdateAddressMutation } from '../../redux/apis/addressApi';
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import addressPanelStyle from "../../style/home/addressPanelStyle";

const AddressPanelScreen = () => {
    const { userId } = useSelector(state => state.auth);
    const [getAddress, { data }] = useLazyGetAddressQuery();
    const [removeAddress, { isSuccess: isDeleteSuccess }] = useDeleteAddressMutation();
    const [updateAddress, { isSuccess: isUpdateSuccess }] = useUpdateAddressMutation();
    const navigation = useNavigation();


    const [refreshing, setRefreshing] = useState(false);
    const [editing, setEditing] = useState(null);
    const [formData, setFormData] = useState({
        username: "",
        contactNo: "",
        flatOrBuilding: "",
        locality: "",
        city: "",
        pincode: ""
    });

    useEffect(() => {
        if (isDeleteSuccess) {
            Toast.show({
                type: "success",
                text1: "Address deleted successfully",
            });
        }
    }, [isDeleteSuccess]);

    useEffect(() => {
        if (isUpdateSuccess) {
            Toast.show({
                type: "success",
                text1: "Address updated successfully",
            });
            setEditing(null);
        }
    }, [isUpdateSuccess]);

    useEffect(() => {
        if (userId) {
            getAddress(userId);
        }
    }, [userId, getAddress]);

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchAddresses();
        setRefreshing(false);
    };
    const handleEdit = (item) => {
        setEditing(item._id);
        setFormData({
            username: item.username,
            contactNo: item.contactNo,
            flatOrBuilding: item.flatOrBuilding,
            locality: item.locality,
            city: item.city,
            pincode: item.pincode
        });
    };

    const handleUpdate = async () => {
        if (!editing || !userId) return;

        if (!formData.username.trim()) {
            Toast.show({ type: "error", text1: "Please enter name" });
            return;
        }
        if (!formData.contactNo.trim() || formData.contactNo.length < 10) {
            Toast.show({ type: "error", text1: "Please enter valid contact number" });
            return;
        }
        if (!formData.flatOrBuilding.trim()) {
            Toast.show({ type: "error", text1: "Please enter flat/building" });
            return;
        }
        if (!formData.locality.trim()) {
            Toast.show({ type: "error", text1: "Please enter locality" });
            return;
        }
        if (!formData.city.trim()) {
            Toast.show({ type: "error", text1: "Please enter city" });
            return;
        }
        if (!formData.pincode.trim() || formData.pincode.length !== 6) {
            Toast.show({ type: "error", text1: "Please enter valid pincode (6 digits)" });
            return;
        }
        await updateAddress({ id: editing, userId, ...formData });
    };


    const renderItem = ({ item }) => (
        <Card style={addressPanelStyle.card}>
            <View style={addressPanelStyle.row}>
                <MaterialCommunityIcons name="home-outline" size={24} color="#4CAF50" />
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

                <View style={addressPanelStyle.actions}>
                    <Text onPress={() => handleEdit(item)} style={{ fontWeight: "500", marginRight: 10 }}>Edit</Text>
                    <IconButton
                        icon="trash-can-outline"
                        iconColor="red"
                        size={20}
                        onPress={async () => {
                            await removeAddress(item._id);
                        }}
                    />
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
                    <Text style={{ fontSize: 18, fontWeight: "600" }}>Add Address</Text>
                </View>
            </Appbar.Header>

            {editing ? (
                <View style={styles.formContainer}>
                    <Text style={styles.formTitle}>Update Address</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Name"
                        value={formData.username}
                        onChangeText={(text) => setFormData({ ...formData, username: text })}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Contact No"
                        value={formData.contactNo}
                        onChangeText={(text) => setFormData({ ...formData, contactNo: text })}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Flat/Building"
                        value={formData.flatOrBuilding}
                        onChangeText={(text) => setFormData({ ...formData, flatOrBuilding: text })}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Locality"
                        value={formData.locality}
                        onChangeText={(text) => setFormData({ ...formData, locality: text })}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="City"
                        value={formData.city}
                        onChangeText={(text) => setFormData({ ...formData, city: text })}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Pincode"
                        value={formData.pincode}
                        onChangeText={(text) => setFormData({ ...formData, pincode: text })}
                    />

                    <Button
                        mode="contained"
                        buttonColor="#4CAF50"
                        style={styles.updateBtn}
                        onPress={handleUpdate}
                    >
                        Save
                    </Button>
                    <Button
                        mode="outlined"
                        style={styles.cancelBtn}
                        onPress={() => setEditing(null)}
                    >
                        Cancel
                    </Button>
                </View>
            ) : (
                <FlatList
                    data={data}
                    keyExtractor={(item) => item._id}
                    renderItem={renderItem}
                    contentContainerStyle={addressPanelStyle.listContainer}
                    ListEmptyComponent={
                        <Text style={{ textAlign: "center", marginTop: 20 }}>
                            No addresses found.
                        </Text>
                    }
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                />
            )}

            {/* {!editing && (
                <TouchableOpacity onPress={() => navigation.navigate("addressScreen")}>
                    <Button
                        mode="contained"
                        buttonColor="#4CAF50"
                        style={addressPanelStyle.saveButton}
                    >
                        Add Address
                    </Button>
                </TouchableOpacity>
            )} */}
        </>
    );
};

export default AddressPanelScreen;

const styles = StyleSheet.create({
    formContainer: {
        padding: 15,
    },
    formTitle: {
        fontSize: 18,
        marginBottom: 10,
        fontWeight: "bold",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 5,
        padding: 15,
        marginBottom: 10,
    },
    updateBtn: {
        marginVertical: 5,
        marginTop: 130
    },
    cancelBtn: {
        marginVertical: 5,
    },
});