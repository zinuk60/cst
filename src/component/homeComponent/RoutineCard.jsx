import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import data from '../../routineData.json'
const RoutineCard = ({ navigation }) => {
  return (
    <View style={{display:'flex',alignItems:'center',marginTop:50}}>
        
                <Text style={styles.text}>Here is your Class Routine</Text>
       
        <View style={styles.cardContainer}>
                <FlatList
   
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.semester}</Text>
            <Pressable onPress={() => navigation.navigate('ShowImage', { image: item.image })}>
               <View style={styles.imageContainer}>
              <Image source={{ uri: item.image}} style={{ width: 20, height: 20 }} />
              <Text>clic to view</Text>
              </View>
            </Pressable>
            
            <Text>{item.shift}</Text>
          </View>
        )}
      />
          </View>
    </View>
  )
}

export default RoutineCard

const styles = StyleSheet.create({
  card: {
    height: 70,
    width: 300,
    backgroundColor: '#fff',
    padding: 20,
    margin: 10,
    borderRadius: 5,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
     

  }
  ,
  cardContainer: {

    
    display: 'flex',
    alignItems: 'center',
  

  },
  imageContainer: {
    display: 'flex',
    
    alignItems: 'center',
  },
  text:{
    fontSize:30,
    color:'#0f0357',
    fontWeight:'bold',
  }
})