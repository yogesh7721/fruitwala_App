

// import React, { useState } from 'react';
// import { Image, Text, View, ScrollView, TouchableOpacity } from 'react-native';
// import { SimpleLineIcons } from '@expo/vector-icons';
// import { Card, Button, Icon, Appbar } from 'react-native-paper';
// import { useNavigation } from '@react-navigation/native';
// import { useDispatch, useSelector } from 'react-redux';
// import cartStStyle from '../../style/home/cart_style';
// import style from "../../constants/colors";
// import { removeFromCart, incrementQty, decrementQty } from '../../redux/slice/cartSlice';

// const CartScreen = () => {
//     const navigation = useNavigation();
//     const dispatch = useDispatch();
//     const wishlistCount = useSelector(state => state.wishlist.items.length);
//     const cartItems = useSelector(state => state.cart.items);
//     const cartCount = cartItems.length

//     return (
//         <View style={{ flex: 1 }}>
//             <Appbar.Header>
//                 <View style={{ flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
//                     <View style={{ flexDirection: "row", alignItems: "center" }}>
//                         <Appbar.Action
//                             onPress={() => navigation.goBack()}
//                             icon="chevron-left"
//                             size={30}
//                         />
//                         <Text style={{ fontSize: 18, fontWeight: "600" }}>Back</Text>
//                     </View>

//                     <View style={cartStStyle.iconsRight}>
//                         <TouchableOpacity
//                             onPress={() => navigation.navigate("whishlist")}
//                             style={cartStStyle.iconWrapper}
//                         >
//                             <SimpleLineIcons
//                                 name="handbag"
//                                 size={24}
//                                 color={wishlistCount > 0 ? "#FF872C" : "black"}
//                             />
//                             {wishlistCount > 0 && (
//                                 <View style={cartStStyle.badge}>
//                                     <Text style={cartStStyle.badgeText}>{wishlistCount}</Text>
//                                 </View>
//                             )}
//                         </TouchableOpacity>

//                         <TouchableOpacity
//                             style={cartStStyle.iconWrapper}
//                         >
//                             <SimpleLineIcons
//                                 name="basket"
//                                 size={24}
//                                 color={cartCount > 0 ? "#FF872C" : "black"}
//                             />
//                             {cartCount > 0 && (
//                                 <View style={cartStStyle.badge}>
//                                     <Text style={cartStStyle.badgeText}>{cartCount}</Text>
//                                 </View>
//                             )}
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </Appbar.Header>

//             <ScrollView contentContainerStyle={{ padding: 10 }} style={{ flex: 1 }}>
//                 {cartItems.map(item => {
//                     const id = item._id ?? item.id;

//                     return (
//                         <Card key={id} style={[cartStStyle.card, { marginBottom: 10 }]}>
//                             <View style={{ flexDirection: "row" }}>
//                                 <Image source={{ uri: item.productImage }} style={cartStStyle.img} resizeMode="contain" />
//                                 <View style={cartStStyle.line} />
//                                 <View style={{ flex: 1 }}>
//                                     <Text style={cartStStyle.name}>{item.productName}</Text>
//                                     <Text style={cartStStyle.price}>Rs {item.productPrice} /Kg</Text>

//                                     <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 15 }}>
//                                         <TouchableOpacity
//                                             style={cartStStyle.removeBtn}
//                                             onPress={() => dispatch(removeFromCart(id))}
//                                         >
//                                             <Text style={cartStStyle.removeText}>Remove</Text>
//                                         </TouchableOpacity>

//                                         <View style={cartStStyle.counterContainer}>
//                                             <TouchableOpacity
//                                                 onPress={() => {
//                                                     if (item.quantity > 1) {
//                                                         dispatch(decrementQty(id));
//                                                     }
//                                                 }}
//                                             >
//                                                 <Text style={cartStStyle.btn}>-</Text>
//                                             </TouchableOpacity>

//                                             <Text style={cartStStyle.qty}>{item.quantity}</Text>

//                                             <TouchableOpacity onPress={() => dispatch(incrementQty(id))}>
//                                                 <Text style={cartStStyle.btn}>+</Text>
//                                             </TouchableOpacity>
//                                         </View>
//                                     </View>
//                                 </View>
//                             </View>
//                         </Card>
//                     );
//                 })}
//             </ScrollView>

//             <View>
//                 {/* <View style={{ marginBottom: 1 }}>
//                     <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>Recommended Fruits</Text>
//                     <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: "row" }}>
//                         {sliderProducts.map(item => (
//                             <View key={item.id} style={cartStStyle.sliderCard}>
//                                 <Image source={item.image} style={cartStStyle.sliderImg} resizeMode="contain" />
//                                 <Text style={cartStStyle.sliderName}>{item.productName}</Text>
//                                 <Text style={cartStStyle.sliderPrice}>Rs.{item.productPrice}/kg</Text>
//                             </View>
//                         ))}
//                     </ScrollView>
//                 </View> */}

//                 <View style={cartStStyle.billcard}>
//                     <View style={cartStStyle.content}>
//                         <View style={cartStStyle.row}>
//                             <Text>Total Item :</Text>
//                             <Text>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</Text>
//                         </View>

//                         <View style={cartStStyle.row}>
//                             <Text>Subtotal :</Text>
//                             <Text>
//                                 ₹ {cartItems.reduce((sum, item) => sum + item.quantity * item.productPrice, 0)}
//                             </Text>
//                         </View>

//                         <View style={cartStStyle.row}>
//                             <Text>Delivery Charges :</Text>
//                             <Text>₹ 20</Text>
//                         </View>

//                         <View style={cartStStyle.row}>
//                             <Text>GST (5%) :</Text>
//                             <Text>
//                                 ₹{" "}
//                                 {(
//                                     cartItems.reduce((sum, item) => sum + item.quantity * item.productPrice, 0) * 0.05
//                                 ).toFixed(2)}
//                             </Text>
//                         </View>

//                         {/* Final Total */}
//                         <View style={cartStStyle.row}>
//                             <Text style={{ fontWeight: "bold" }}>Total Price :</Text>
//                             <Text style={{ fontWeight: "bold" }}>
//                                 ₹{" "}
//                                 {(
//                                     cartItems.reduce((sum, item) => sum + item.quantity * item.productPrice, 0) +
//                                     20 +
//                                     cartItems.reduce((sum, item) => sum + item.quantity * item.productPrice, 0) * 0.05
//                                 ).toFixed(2)}
//                             </Text>
//                         </View>

//                         <Button
//                             onPress={() => navigation.navigate("selectAddress")}
//                             mode="contained"
//                             style={style.btn}
//                         >
//                             Proceed
//                         </Button>
//                     </View>
//                 </View>

//             </View>
//         </View>
//     );
// };

// export default CartScreen;




import React, { useState } from 'react';
import { Image, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SimpleLineIcons } from '@expo/vector-icons';
import { Card, Button, Icon, Appbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import cartStStyle from '../../style/home/cart_style';
import style from "../../constants/colors";
import { removeFromCart, incrementQty, decrementQty } from '../../redux/slice/cartSlice';

const CartScreen = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const wishlistCount = useSelector(state => state.wishlist.items.length);
    const cartItems = useSelector(state => state.cart.items);
    const cartCount = cartItems.length

    return (
        <View style={{ flex: 1 }}>
            <Appbar.Header>
                <View style={{ flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <Appbar.Action
                            onPress={() => navigation.goBack()}
                            icon="chevron-left"
                            size={30}
                        />
                        <Text style={{ fontSize: 18, fontWeight: "600" }}>Back</Text>
                    </View>
                    <View style={cartStStyle.iconsRight}>
                        <TouchableOpacity
                            onPress={() => navigation.navigate("whishlist")}
                            style={cartStStyle.iconWrapper}
                        >
                            <SimpleLineIcons
                                name="handbag"
                                size={24}
                                color={wishlistCount > 0 ? "#FF872C" : "black"}
                            />
                            {wishlistCount > 0 && (
                                <View style={cartStStyle.badge}>
                                    <Text style={cartStStyle.badgeText}>{wishlistCount}</Text>
                                </View>
                            )}
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={cartStStyle.iconWrapper}
                        >
                            <SimpleLineIcons
                                name="basket"
                                size={24}
                                color={cartCount > 0 ? "#FF872C" : "black"}
                            />
                            {cartCount > 0 && (
                                <View style={cartStStyle.badge}>
                                    <Text style={cartStStyle.badgeText}>{cartCount}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </Appbar.Header>

            <ScrollView contentContainerStyle={{ padding: 10 }} style={{ flex: 1 }}>
                {cartItems.map(item => {
                    const id = item._id ?? item.id;

                    return (
                        <Card key={id} style={[cartStStyle.card, { marginBottom: 10 }]}>
                            <View style={{ flexDirection: "row" }}>
                                <Image source={{ uri: item.productImage }} style={cartStStyle.img} resizeMode="contain" />
                                <View style={cartStStyle.line} />
                                <View style={{ flex: 1, paddingLeft: 5 }}>
                                    <Text style={cartStStyle.name}>{item.productName}</Text>
                                    <Text style={cartStStyle.price}>Rs {item.productPrice} /Kg</Text>

                                    <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 10 }}>
                                        <TouchableOpacity
                                            style={cartStStyle.removeBtn}
                                            onPress={() => dispatch(removeFromCart(id))}
                                        >
                                            <Text style={cartStStyle.removeText}>Remove</Text>
                                        </TouchableOpacity>

                                        <View style={cartStStyle.counterContainer}>
                                            <TouchableOpacity
                                                onPress={() => {
                                                    if (item.quantity > 1) {
                                                        dispatch(decrementQty(id));
                                                    }
                                                }}
                                            >
                                                <Text style={cartStStyle.btn}>-</Text>
                                            </TouchableOpacity>

                                            <Text style={cartStStyle.qty}>{item.quantity}</Text>

                                            <TouchableOpacity onPress={() => dispatch(incrementQty(id))}>
                                                <Text style={cartStStyle.btn}>+</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </Card>
                    );
                })}
            </ScrollView>

            <View>
                {/* <View style={{ marginBottom: 1 }}>
                    <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>Recommended Fruits</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: "row" }}>
                        {sliderProducts.map(item => (
                            <View key={item.id} style={cartStStyle.sliderCard}>
                                <Image source={item.image} style={cartStStyle.sliderImg} resizeMode="contain" />
                                <Text style={cartStStyle.sliderName}>{item.productName}</Text>
                                <Text style={cartStStyle.sliderPrice}>Rs.{item.productPrice}/kg</Text>
                            </View>
                        ))}
                    </ScrollView>
                </View> */}

                <View style={cartStStyle.billcard}>
                    <View style={cartStStyle.content}>
                        <View style={cartStStyle.row}>
                            <Text>Total Item :</Text>
                            {/* <Text>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</Text> */}
                            <Text>{cartCount}</Text>
                        </View>

                        <View style={cartStStyle.row}>
                            <Text>Subtotal :</Text>
                            <Text>
                                ₹ {cartItems.reduce((sum, item) => sum + item.quantity * item.productPrice, 0)}
                            </Text>
                        </View>

                        <View style={cartStStyle.row}>
                            <Text>Delivery Charges :</Text>
                            <Text>
                                {
                                    !cartItems || cartItems.length === 0
                                        ? "₹ 0"
                                        : "₹ 20"
                                }
                            </Text>
                        </View>

                        <View style={cartStStyle.row}>
                            <Text>GST (5%) :</Text>
                            <Text>
                                ₹{" "}
                                {(
                                    cartItems.reduce((sum, item) => sum + item.quantity * item.productPrice, 0) * 0.05
                                ).toFixed(2)}
                            </Text>
                        </View>

                        <View style={cartStStyle.row}>
                            <Text style={{ fontWeight: "bold" }}>Total Price :</Text>
                            <Text style={{ fontWeight: "bold" }}>
                                ₹{" "}
                                {
                                    !cartItems || cartItems.length === 0
                                        ? "0"
                                        : (

                                            cartItems.reduce((sum, item) => sum + item.quantity * item.productPrice, 0) +
                                            20 +
                                            cartItems.reduce((sum, item) => sum + item.quantity * item.productPrice, 0) * 0.05
                                        ).toFixed(2)}
                            </Text>
                        </View>

                        <Button
                            disabled={!cartItems || cartItems.length === 0}
                            onPress={() => navigation.navigate("selectAddress")}
                            mode="contained"
                            style={style.btn}
                        >
                            Proceed
                        </Button>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default CartScreen;