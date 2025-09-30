import React, { useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import profleStyle from '../../style/home/profile_style'
import { useNavigation } from "expo-router";
import { Appbar, Button, Icon } from "react-native-paper";
import { useGetProfileQuery } from "../../redux/apis/authApi";
import { useSelector } from "react-redux";

const ProfileScreen = () => {
    const navigation = useNavigation()
    const userId = useSelector((state) => state.auth.userId);
    const { data } = useGetProfileQuery(userId)

    return (
        <View style={profleStyle.container}>
            {/* <Appbar.Header>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 10 }}>
                    <Icon source="arrow-left" size={30} color="black" />
                </TouchableOpacity>
                <Appbar.Content title="Profile" />
                <Button
                    mode="contained"
                    style={{ backgroundColor: "#57883C" }}
                    onPress={() => navigation.navigate("loginpage")}
                >
                    Logout
                </Button>
            </Appbar.Header> */}
            <Appbar.Header>
                <View style={{ flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <Appbar.Action
                            style={{ fontSize: 18, fontWeight: "500", marginLeft: -10 }}
                            onPress={() => navigation.goBack()}
                            icon="chevron-left"
                            size={28}
                        />
                        <Text style={{ fontSize: 18, fontWeight: "500", marginLeft: -10 }}>Profile</Text>
                    </View>
                    <Button mode="contained" style={{ backgroundColor: "#57883C" }} onPress={() => navigation.navigate("loginpage")} >
                        Logout
                    </Button>
                </View>
            </Appbar.Header>


            <View style={profleStyle.profileRow}>
                <View style={profleStyle.initials}>
                    <Text style={profleStyle.initialsText}>
                        {data?.name
                            ? (() => {
                                const words = data.name.trim().split(/\s+/);
                                return words.length === 1
                                    ? words[0][0].toUpperCase()
                                    : (words[0][0] + words.slice(-1)[0][0]).toUpperCase();
                            })()
                            : ""}
                    </Text>

                </View>

                <View style={profleStyle.info}>
                    <Text style={profleStyle.name}>{data?.name}</Text>
                    <Text style={profleStyle.email}>{data?.contact}</Text>
                </View>

                <TouchableOpacity>
                    <Text style={profleStyle.edit}>Edit</Text>
                </TouchableOpacity>
            </View>

            <View style={profleStyle.card}>
                <View style={profleStyle.option}>
                    <TouchableOpacity onPress={() => navigation.navigate("order")}>
                        <View style={profleStyle.icon}>
                            <Ionicons name="bag-outline" color="#000" size={24} />
                        </View>
                        <Text style={profleStyle.label}>Your Orders</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={() => navigation.navigate("addresspanel")}>
                    <View style={profleStyle.option}>
                        <View style={profleStyle.icon}>
                            <AntDesign name="home" color="#000" size={24} />
                        </View>
                        <Text style={profleStyle.label}>Address</Text>
                    </View>
                </TouchableOpacity>

                <View style={profleStyle.option}>
                    <View style={profleStyle.icon}>
                        <AntDesign name="questioncircleo" color="#000" size={24} />
                    </View>
                    <Text style={profleStyle.label}>Help & Support</Text>
                </View>
            </View>

        </View>
    );
};
export default ProfileScreen;

const styles = StyleSheet.create({});