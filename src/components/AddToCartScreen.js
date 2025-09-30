import React, { useState } from 'react'
import { Image, Text, TouchableOpacity, View, ScrollView } from 'react-native'
import { MaterialCommunityIcons, SimpleLineIcons } from '@expo/vector-icons';
import addToCartStyle from "../style/home/add_to_cart_style"
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/slice/cartSlice';
import { Appbar, Icon } from 'react-native-paper';

const AddToCartScreen = () => {
    const wishlistCount = useSelector(state => state.wishlist.items.length);
    const cartCount = useSelector(state => state.cart.items.length);
    const [quantity, setQuantity] = useState(1);
    const navigation = useNavigation();
    const route = useRoute()
    const { product } = route.params

    const dispatch = useDispatch();

    const handleAddToCart = () => {
        dispatch(addToCart({ ...product, quantity }));
        navigation.navigate("cart");
    };

    return (
        <View style={addToCartStyle.container}>
            <View style={addToCartStyle.topHeader}>
                <Appbar.Header style={{ backgroundColor: "transparent" }}>
                    <Appbar.Action
                        onPress={() => navigation.goBack()}
                        icon="chevron-left"
                        size={32}
                        color="white"
                    />
                </Appbar.Header>

                <View style={addToCartStyle.iconsRight}>
                    <TouchableOpacity onPress={() => navigation.navigate("whishlist")} style={addToCartStyle.iconWrapper}>
                        <SimpleLineIcons name="handbag" size={24} color="white" />
                        {wishlistCount > 0 && (
                            <View style={addToCartStyle.badge}>
                                <Text style={addToCartStyle.badgeText}>{wishlistCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => navigation.navigate("cart")} style={addToCartStyle.iconWrapper}>
                        <SimpleLineIcons name="basket" size={24} color="white" />
                        {cartCount > 0 && (
                            <View style={addToCartStyle.badge}>
                                <Text style={addToCartStyle.badgeText}>{cartCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>
            </View>

            <Image
                source={{ uri: product.productImage }}
                style={addToCartStyle.image}
            />

            <View style={addToCartStyle.detailsWrapper}>
                <View style={{ paddingLeft: 25, marginVertical: 15 }}>
                    <Text style={addToCartStyle.title}>{product.productName}</Text>
                    <Text style={addToCartStyle.price}>Rs.{product.productPrice}/Kg</Text>
                </View>

                <View style={[addToCartStyle.counterContainer, { marginLeft: 16 }]}>
                    <TouchableOpacity onPress={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}>
                        <Text style={addToCartStyle.btn}>-</Text>
                    </TouchableOpacity>
                    <Text style={addToCartStyle.qty}>{quantity}</Text>
                    <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                        <Text style={addToCartStyle.btn}>+</Text>
                    </TouchableOpacity>
                </View>

                <View style={addToCartStyle.divider} />

                <ScrollView
                    style={{ flex: 1, paddingHorizontal: 16 }}
                    contentContainerStyle={{ paddingBottom: 100 }}
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={addToCartStyle.descTitle}>Description</Text>
                    <Text style={addToCartStyle.descText}>
                        {product.description && product.description.trim() !== ""
                            ? product.description
                            : product.healthBenefits && product.healthBenefits.trim() !== ""
                                ? product.healthBenefits
                                : product.nutritionValue && product.nutritionValue.trim() !== ""
                                    ? product.nutritionValue
                                    : "No details available"}
                    </Text>
                </ScrollView>

                <View style={addToCartStyle.bottom}>
                    <View style={addToCartStyle.basket}>
                        <SimpleLineIcons name="basket" size={24} color="#57883C" />
                        {quantity > 0 && (
                            <View style={addToCartStyle.badge}>
                                <Text style={addToCartStyle.badgeText}>{quantity}</Text>
                            </View>
                        )}
                    </View>
                    <Text style={addToCartStyle.priceTag}>
                        <Text style={{ color: "#57883C" }}>Price</Text> : Rs.{product.productPrice * quantity}/Kg
                    </Text>
                    <TouchableOpacity style={addToCartStyle.addBtn} onPress={handleAddToCart}>
                        <Text style={addToCartStyle.addBtnText}>Add To Cart</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default AddToCartScreen
