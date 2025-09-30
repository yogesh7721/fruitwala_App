import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { PaperProvider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import LoginScreen from './src/screens/Auth/LoginScreen'
import LoginOtpScreen from './src/screens/Auth/LoginOtpScreen'
import Splash_gif from './src/screens/Splash/Splash_gif'
import Splash_1 from './src/screens/Splash/Splash_1'
import Splash_2 from './src/screens/Splash/Splash_2'
import Splash_3 from './src/screens/Splash/Splash_3'
import Splash_4 from './src/screens/Splash/Splash_4'
import BottomTab from './src/components/BottomTab'
import AddToCartScreen from './src/components/AddToCartScreen'
import OrderPage from './src/screens/Home/OrderPage'
import AddressPanelScreen from './src/screens/Home/AddressPanelScreen'
import AddAddressScreen from './src/screens/Home/AddAddressScreen'
import Checkout from './src/screens/Home/Checkout'
import SuccessScreen from './src/screens/Home/SuccessScreen'
import AddaddressProceed from './src/screens/Home/AddaddressProceed'
import CartScreen from './src/screens/Home/CartScreen'
import WishListScreen from './src/screens/Home/WishListScreen'
import PaginationDots from './src/components/PaginationDots'
import RegisterScreen from './src/screens/Auth/RegisterScreen'
import { store } from './src/redux/store'
import { Provider } from 'react-redux'
import Toast from 'react-native-toast-message'
import Splash from './src/screens/Splash/Splash'
import SelectAddress from './src/screens/Home/SelectAddress'
import OrderDetail from './src/screens/Home/OrderDetail'

const App = () => {
  const Stack = createNativeStackNavigator()
  return <>
    <Provider store={store}>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            {/* <Stack.Screen name="stackk" component={Splash} /> */}
            {/* <Stack.Screen name="registerpage" component={RegisterScreen} /> */}
            <Stack.Screen name="loginpage" component={LoginScreen} />
            <Stack.Screen name="otpscreen" component={LoginOtpScreen} />
            <Stack.Screen name="homescreen" component={BottomTab} />
            <Stack.Screen name="addtocart" component={AddToCartScreen} />
            <Stack.Screen name="order" component={OrderPage} />
            <Stack.Screen name="address" component={AddressPanelScreen} />
            <Stack.Screen name="orderDetail" component={OrderDetail} />
            <Stack.Screen name="addresspanel" component={AddressPanelScreen} />
            <Stack.Screen name="addressScreen" component={AddAddressScreen} />
            <Stack.Screen name="checkout" component={Checkout} />
            <Stack.Screen name="cart" component={CartScreen} />
            <Stack.Screen name="whishlist" component={WishListScreen} />
            <Stack.Screen name="success" component={SuccessScreen} />
            <Stack.Screen name="proceed" component={AddaddressProceed} />
            <Stack.Screen name="paginationdots" component={PaginationDots} />
            <Stack.Screen name="selectAddress" component={SelectAddress} />
          </Stack.Navigator>
          <Toast />
        </NavigationContainer>
      </PaperProvider >
    </Provider>
  </>
}

export default App

const styles = StyleSheet.create({})



