import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'

const _layout = () => {
  return (
    <View className='flex flex-1'>
      <Tabs screenOptions={{
        headerShown: false
      }}>
        <Tabs.Screen name='index' options={{
          title: "Home"
        }}/>

        <Tabs.Screen name='form' options={{
          title: "Form"
        }}/>
      </Tabs>
    </View>
  )
}

export default _layout