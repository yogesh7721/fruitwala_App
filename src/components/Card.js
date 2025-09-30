// import React, { useState } from 'react';
// import { View, Text, Image, FlatList, TouchableOpacity } from 'react-native';
// import { AntDesign } from '@expo/vector-icons';
// import cardStyle from "../style/home/card_style";
// import { useGetProductsQuery } from '../redux/apis/products.api';
// import { useNavigation } from '@react-navigation/native';

// const Card = ({ selectedCategory, selectedSubcategory }) => {
//     const { data, isLoading, error } = useGetProductsQuery();
//     const navigation = useNavigation();

//     const products = data?.data || [];
//     const [liked, setLiked] = useState({});

//     const toggleLike = (id) => {
//         setLiked((prev) => ({
//             ...prev,
//             [id]: !prev[id],
//         }));
//     };

//     if (isLoading) {
//         return (
//             <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//                 <Text>Loading...</Text>
//             </View>
//         );
//     }

//     if (error) return <Text>Error loading products</Text>;

//     const filteredProducts = products.filter((product) => {
//         if (!selectedCategory) return true;

//         const matchCategory = product.category?._id === selectedCategory._id;

//         if (selectedSubcategory) {
//             const matchSubcategory = product.subcategory === selectedSubcategory.name;
//             return matchCategory && matchSubcategory;
//         }

//         return matchCategory;
//     });

//     const renderItem = ({ item }) => {
//         const isLiked = liked[item._id] || false;

//         return (
//             <TouchableOpacity
//                 style={cardStyle.card}
//                 onPress={() => navigation.navigate("addtocart", { product: item })}
//             >
//                 {/* Heart Icon */}
//                 <TouchableOpacity
//                     style={cardStyle.heartIcon}
//                     onPress={() => toggleLike(item._id)}
//                 >
//                     <AntDesign
//                         name={isLiked ? "heart" : "hearto"}
//                         size={20}
//                         color="#FF872C"
//                     />
//                 </TouchableOpacity>

//                 <Image
//                     source={{ uri: item.productImage }}
//                     style={cardStyle.img}
//                     resizeMode="contain"
//                 />
//                 <Text style={cardStyle.name}>{item.productName}</Text>
//                 <Text style={cardStyle.price}>Price: ₹{item.productPrice}/kg</Text>

//                 <TouchableOpacity onPress={() => navigation.navigate("addtocart", { product: item })} style={cardStyle.addBtn}>
//                     <AntDesign name="plus" size={16} color="#fff" />
//                 </TouchableOpacity>
//             </TouchableOpacity >
//         );
//     };

//     return (
//         <FlatList
//             data={filteredProducts}
//             keyExtractor={(item) => item._id.toString()}
//             renderItem={renderItem}
//             numColumns={2}
//             columnWrapperStyle={{ justifyContent: 'space-between' }}
//             contentContainerStyle={{ paddingHorizontal: 15, marginVertical: 20 }}
//             showsVerticalScrollIndicator={false}
//             scrollEnabled={false}
//             ListHeaderComponent={() => <View style={cardStyle.sectionWrapper} />}
//         />
//     );
// };

// export default Card;


import React, { useMemo } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import cardStyle from "../style/home/card_style";
import { useGetProductsQuery } from '../redux/apis/products.api';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { toggleWishlist } from '../redux/slice/wishlistSlice';

const Card = ({ selectedCategory, selectedSubcategory }) => {
    const { data, isLoading, error } = useGetProductsQuery();
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const products = data?.data || [];
    const wishlistItems = useSelector(state => state.wishlist.items || []);

    const likedMap = useMemo(() => {
        const m = {};
        wishlistItems.forEach(i => {
            const id = (i._id ?? i.id)?.toString();
            if (id) m[id] = true;
        });
        return m;
    }, [wishlistItems]);

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Text>Loading...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={{ padding: 16 }}>
                <Text>Error loading products</Text>
            </View>
        );
    }

    const filteredProducts = products.filter((product) => {
        if (!selectedCategory) return true;
        const matchCategory = product.category?._id === selectedCategory._id;
        if (selectedSubcategory) {
            const matchSubcategory = product.subcategory === selectedSubcategory.name;
            return matchCategory && matchSubcategory;
        }
        return matchCategory;
    });

    const renderItem = ({ item }) => {
        const id = (item._id ?? item.id)?.toString();
        const isLiked = !!likedMap[id];

        return (
            <TouchableOpacity
                style={cardStyle.card}
                onPress={() => navigation.navigate("addtocart", { product: item })}
                activeOpacity={0.9}
            >
                <TouchableOpacity
                    style={cardStyle.heartIcon}
                    onPress={() => dispatch(toggleWishlist(item))}
                >
                    <AntDesign
                        name={isLiked ? "heart" : "hearto"}
                        size={20}
                        color={isLiked ? "#FF872C" : "#FF872C"}
                    />
                </TouchableOpacity>

                <Image
                    source={{ uri: item.productImage }}
                    style={cardStyle.img}
                    resizeMode="contain"
                />
                <Text style={cardStyle.name}>{item.productName}</Text>
                <Text style={cardStyle.price}>Price: ₹{item.productPrice}/kg</Text>

                <TouchableOpacity onPress={() => navigation.navigate("addtocart", { product: item })} style={cardStyle.addBtn}>
                    <AntDesign name="plus" size={16} color="#fff" />
                </TouchableOpacity>
            </TouchableOpacity>
        );
    };

    return (
        <FlatList
            data={filteredProducts}
            keyExtractor={(item) => (item._id ?? item.id).toString()}
            renderItem={renderItem}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: "space-between" }}
            contentContainerStyle={{ paddingHorizontal: 15, marginVertical: 20 }}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            ListHeaderComponent={() => <View style={cardStyle.sectionWrapper} />}
        />
    );
};

export default Card;
