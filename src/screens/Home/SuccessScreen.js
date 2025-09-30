
import React, { useEffect } from 'react';
import { Platform, View } from 'react-native';
import { Video } from 'expo-av';
import video from '../../assets/images/success.mp4';
import { useNavigation } from '@react-navigation/native';

const SuccessScreen = () => {

  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate("homescreen");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigation]);

  if (Platform.OS === 'web') {
    return (
      <video
        src={video}
        autoPlay
        muted
        style={{
          width: '100vw',
          height: '100vh',
          objectFit: 'contain',
          backgroundColor: 'black'
        }}
      />
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Video
        source={video}
        style={{ flex: 1 }}
        resizeMode="contain"
        shouldPlay
        isLooping={false}
      />
    </View>
  );
};

export default SuccessScreen;
