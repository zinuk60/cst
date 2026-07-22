import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import heroImage from '../../Image/hero.jpg'
const Hero = () => {
  return (
    <View style={styles.container}>
          <ImageBackground source={heroImage} style={styles.backgroundImage} resizeMode="cover">
            <Text style={styles.text1}>Welcome To Our App</Text>
            <Text style={styles.text2}>Manage r Your Department from here</Text>
      </ImageBackground>
    </View>
  )
}

export default HeroJ

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 200,
    
    }
    ,
    backgroundImage: {
        width: '100%',
        height: '100%',
    },
    text1: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 80,
    },
    text2: {
        color: 'white',
        fontSize: 16,
        textAlign: 'center',
        marginTop: 10,
    }
})