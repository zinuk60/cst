import { Text, View } from 'react-native'
import React from 'react'
import Home from './src/Home'
import Login from './src/Login'
import ShowImage from './src/component/homeComponent/ShowImage'

import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createStackNavigator();

function MyStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="ShowImage" component={ShowImage} />
    </Stack.Navigator>
  );
}

const App = () => {

  return (
   <NavigationContainer>
    <MyStack></MyStack>
   </NavigationContainer>
   
  )
}

export default App
