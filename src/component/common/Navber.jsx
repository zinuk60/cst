import { Button, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import logo from '../../Image/logo.jpg'

const Navber = ({navigation}) => {
  return (
    <View style={styles.Navber}>
        <View style={styles.NavLeft}>
            <Image style={styles.logo} source={logo}></Image>
            <Text style={styles.appName} > CST  Management </Text>
        </View>
      
      <Button color='#260364' width={100}  title="Login" onPress={() => navigation.navigate('Login')} ></Button>

    </View>
  )
}

export default Navber

const styles = StyleSheet.create({
    Navber: {
        height: 50,
        width: '100%',
       display: 'flex',
       justifyContent: 'space-between',
       flexDirection: 'row',
       alignItems: 'center',
       paddingHorizontal: 10,
       backgroundColor: 'lightgray', 
    },
    NavLeft: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {

        height: 40,
        width: 45,
    },
    appName:{
        color:'#0f0357',
        fontWeight: '800',
        fontSize: 18,
        marginLeft:5,
    },

})