import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image, TextInput, FlatList } from 'react-native';
import topTabStyle from "../style/home/top_tab_style";
import cardSliderStyle from "../style/home/card_slider_style";
import { Ionicons } from '@expo/vector-icons';
import { useGetCategoriesQuery } from '../redux/apis/categories.api';

const TopTab = ({ children }) => {
    const { data } = useGetCategoriesQuery();
    const categories = data?.data || [];

    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSubcategory, setSelectedSubcategory] = useState(null);

    useEffect(() => {
        if (categories.length > 0 && !selectedCategory) {
            setSelectedCategory(categories[0]);
            if (categories[0].subcategories?.length > 0) {
                setSelectedSubcategory(categories[0].subcategories[0]);
            }
        }
    }, [categories]);

    const handleCategoryPress = (category) => {
        setSelectedCategory(category);
        if (category.subcategories?.length > 0) {
            setSelectedSubcategory(category.subcategories[0]);
        } else {
            setSelectedSubcategory(null);
        }
    };

    const renderItem = ({ item }) => {
        const isSelected = selectedSubcategory?._id === item._id;

        return (
            <TouchableOpacity
                style={[
                    cardSliderStyle.card,
                    { backgroundColor: isSelected ? "#57883c" : "#DBFFDB" }
                ]}
                onPress={() => setSelectedSubcategory(item)}
            >
                <Image source={{ uri: item.image }} style={cardSliderStyle.image} />
                <Text
                    style={[
                        cardSliderStyle.title,
                        { color: isSelected ? "#fff" : "#57883c" }
                    ]}
                >
                    {item.name}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <>
            <View style={topTabStyle.searchContainer}>
                <Ionicons name="" size={20} color="#999" />
                <TextInput
                    style={topTabStyle.searchInput}
                    placeholder="Search"
                />
            </View>

            {/* Categories */}
            <View style={topTabStyle.container}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={topTabStyle.scrollContent}
                >
                    {categories.map((item) => {
                        const isSelected = selectedCategory?._id === item._id;
                        return (
                            <TouchableOpacity
                                key={item._id}
                                style={topTabStyle.tab}
                                onPress={() => handleCategoryPress(item)}
                            >
                                <Image source={{ uri: item.image }} style={topTabStyle.icon} />
                                <Text
                                    style={[
                                        topTabStyle.text,
                                        !isSelected && topTabStyle.inactiveText
                                    ]}
                                >
                                    {item.name}
                                </Text>
                                {isSelected && <View style={topTabStyle.underline} />}
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            <FlatList
                data={selectedCategory?.subcategories || []}
                renderItem={renderItem}
                keyExtractor={(item) => item._id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={cardSliderStyle.listContainer}
            />

            {children(selectedCategory, selectedSubcategory)}
        </>
    );
};

export default TopTab;

const styles = StyleSheet.create({});
