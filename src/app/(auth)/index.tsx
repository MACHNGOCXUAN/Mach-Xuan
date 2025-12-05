import { View, Text, TextInput, Pressable } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

const index = () => {
  const router = useRouter()
  return (
    <View className='flex flex-1 px-6'>
      <Text className='flex justify-center text-2xl font-bold text-blue-600 mt-5'>Thông tin cá nhân</Text>

      <View className='bg-white p-6 shadow-lg rounded-2xl'>
        <Text className='mb-1'>Họ và tên</Text>
        <TextInput value='Mạch Ngọc Xuân' className='border border-gray-300 px-4 py-3 mb-2'/>

        <Text className='mb-1'>MSSV</Text>
        <TextInput value='22656961' className='border border-gray-300 px-4 py-3 mb-2'/>

        <Text className='mb-1'>Lớp</Text>
        <TextInput value='Kỹ thuật phần mềm' className='border border-gray-300 px-4 py-3 mb-2'/>
      </View>

      <Pressable className='bg-blue-600 rounded-xl py-3 mt-5' onPress={() => router.push("/(home)")}>
        <Text className='text-center text-white font-semibold'>Đăng nhập</Text>
      </Pressable>
    </View>
  )
}

export default index