
import React from 'react';
import { Platform, View } from 'react-native';
import { Video } from 'expo-av';
import video from '../../assets/images/flow2.mp4';

const Splash_gif = ({ navigation }) => {
    if (Platform.OS === 'web') {
        return (
            <video
                src={video}
                autoPlay
                muted
                style={{ width: '100%', height: '100vh', objectFit: 'cover' }}
                onEnded={() => navigation.replace('splash1')}
            />
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <Video
                source={video}
                style={{ flex: 1 }}
                resizeMode="cover"
                shouldPlay
                isLooping={false}
                onPlaybackStatusUpdate={(status) => {
                    if (status.didJustFinish) navigation.replace('splash1');
                }}
            />
        </View>
    );
};

export default Splash_gif;