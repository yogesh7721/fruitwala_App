import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import cardSliderStyle from "../style/home/card_slider_style"

const CardSlider = ({ data, selectedId, setSelectedId }) => {

    const renderItem = ({ item }) => {
        const isSelected = selectedId === item.id;
        return (
            <TouchableOpacity
                style={[
                    cardSliderStyle.card,
                    { backgroundColor: isSelected ? "#57883c" : item.bgColor }
                ]}
                onPress={() => setSelectedId(item.id)}
            >
                <Image source={item.image} style={cardSliderStyle.image} />
                <Text style={[
                    cardSliderStyle.title,
                    { color: isSelected ? "white" : "#57883c" }
                ]}>
                    {item.title}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={cardSliderStyle.listContainer}
        />
    );
};

export default CardSlider;
