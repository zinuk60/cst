import { StyleSheet, Text, View, Button} from 'react-native'; 
import React from 'react';
import Navber from './component/common/Navber';
import RoutineCard from './component/homeComponent/RoutineCard';
import Hero from './component/homeComponent/Hero';

const Home = () => {
  return (
    <View style={styles.container}>
     <Navber navigation={navigation}></Navber>
 
       <Hero></Hero>
     

     <RoutineCard navigation={navigation}></RoutineCard>
 


    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
       
  },
  text: {
    fontSize: 20,
    marginBottom: 20,
  },
  card: {
    width: 200,
    height: 100,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
});