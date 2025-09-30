import React from 'react';
import { View, StyleSheet } from 'react-native';
import paginationDotsStyle from "../style/onbording/pagination_dots_style"

const PaginationDots = ({ total, currentIndex }) => {
    return (
        <View style={paginationDotsStyle.dotsContainer}>
            {Array.from({ length: total }).map((_, i) => (
                <View
                    key={i}
                    style={[
                        paginationDotsStyle.dot,
                        { opacity: i === currentIndex ? 1 : 0.3 },
                    ]}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({});

export default PaginationDots;
