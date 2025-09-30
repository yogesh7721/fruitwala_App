import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import topHeaderStyle from "../style/home/top_header_style"
import { useNavigation } from 'expo-router';
import { useSelector } from 'react-redux';

const TopHeader = () => {
    const wishlistCount = useSelector(state => state.wishlist.items.length);
    const cartCount = useSelector(state => state.cart.items.length);
    const navigation = useNavigation()
    return (
        <View style={topHeaderStyle.container}>
            <TouchableOpacity>
                <Ionicons name="filter-outline" size={24} color="black" />
            </TouchableOpacity>

            <TouchableOpacity style={topHeaderStyle.selectBox}>
                <SimpleLineIcons name="location-pin" color="#4CAF50" size={18} style={{ marginRight: 5 }} />
                <Text style={topHeaderStyle.selectText}>Select Location</Text>
                <Ionicons name="chevron-down-outline" size={16} color="#4CAF50" style={{ marginLeft: 5 }} />
            </TouchableOpacity>

            <View style={topHeaderStyle.iconsRight}>
                <TouchableOpacity onPress={() => navigation.navigate("whishlist")} style={topHeaderStyle.iconWrapper}>
                    <SimpleLineIcons name="handbag" size={24} color={wishlistCount > 0 ? "#FF872C" : "black"} />
                    {wishlistCount > 0 && (
                        <View style={topHeaderStyle.badge}>
                            <Text style={topHeaderStyle.badgeText}>{wishlistCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate("cart")} style={topHeaderStyle.iconWrapper}>
                    <SimpleLineIcons name="basket" size={24} color={cartCount > 0 ? "#FF872C" : "black"} />
                    {cartCount > 0 && (
                        <View style={topHeaderStyle.badge}>
                            <Text style={topHeaderStyle.badgeText}>{cartCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default TopHeader;

const styles = StyleSheet.create({});
