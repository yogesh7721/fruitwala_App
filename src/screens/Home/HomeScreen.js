
import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import TopHeader from '../../components/TopHeader';
import TopTab from '../../components/TopTab';
import Card from '../../components/Card';

const BOTTOM_TAB_HEIGHT = 90;

const HomeScreen = () => {
    return (
        <View style={styles.container}>
            <TopHeader />

            <ScrollView
                contentContainerStyle={[styles.scrollContent, { paddingBottom: BOTTOM_TAB_HEIGHT }]}
                showsVerticalScrollIndicator={false}
            >
                <TopTab>
                    {(selectedCategory, selectedSubcategory) => (
                        <Card
                            selectedCategory={selectedCategory}
                            selectedSubcategory={selectedSubcategory}
                        />
                    )}
                </TopTab>
            </ScrollView>
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        paddingTop: 10
    },
});
