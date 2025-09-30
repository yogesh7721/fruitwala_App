import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import WhishlistStyle from "../../style/home/whishlist_style";
import { useNavigation } from '@react-navigation/native';
import { Appbar, Icon } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { toggleWishlist } from '../../redux/slice/wishlistSlice';

const WishListScreen = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const items = useSelector(state => state.wishlist.items || []);

    const renderItem = ({ item }) => {
        const id = (item._id ?? item.id)?.toString();

        return (
            <View style={WhishlistStyle.card}>
                <TouchableOpacity
                    style={WhishlistStyle.heartIcon}
                    onPress={() => dispatch(toggleWishlist(item))}
                >
                    <AntDesign name="heart" size={20} color="#FF872C" />
                </TouchableOpacity>

                {item.productImage ? (
                    <Image source={{ uri: item.productImage }} style={WhishlistStyle.img} resizeMode="contain" />
                ) : (
                    <Image source={item.image} style={WhishlistStyle.img} resizeMode="contain" />
                )}

                <Text style={WhishlistStyle.name}>{item.productName ?? item.name}</Text>
                <Text style={WhishlistStyle.price}>Price : ₹{item.productPrice ?? item.price}/kg</Text>

                <TouchableOpacity style={WhishlistStyle.addBtn} onPress={() => navigation.navigate('addtocart', { product: item })}>
                    <AntDesign name="plus" size={16} color="#fff" />
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={{ flex: 1 }}>
            <Appbar.Header>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Appbar.Action
                        onPress={() => navigation.goBack()} icon="chevron-left" size={34} />
                    <Text style={{ fontSize: 18, fontWeight: "600" }}>whishlist</Text>
                </View>
            </Appbar.Header>

            {items.length === 0 ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text>No favorites yet.</Text>
                </View>
            ) : (
                <FlatList
                    data={items}
                    keyExtractor={(item) => (item._id ?? item.id).toString()}
                    renderItem={renderItem}
                    numColumns={2}
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                    contentContainerStyle={{ paddingHorizontal: 15, marginVertical: 20 }}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </View>
    );
};

export default WishListScreen;
