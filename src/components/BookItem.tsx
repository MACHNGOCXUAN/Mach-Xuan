import { removeBook, useAppDispatch } from "@/core/store";
import { Book } from "@/core/types";
import { useFetch } from "@/core/useFetch";
import { useRouter } from "expo-router";
import React from "react";
import { View, Text, Image, TouchableOpacity, Pressable } from "react-native";

type Props = {
  book: Book;
};

const BookItem = ({ book }: Props) => {
  const { isLoading, del } = useFetch(
    "https://67c83c700acf98d0708588de.mockapi.io/api/v1"
  );
  const dispatch = useAppDispatch();
  const router = useRouter()

  const handleDelete = () => {
    del(`/movies/${book.id}`).then(() => dispatch(removeBook(book.id)));
  };
  
  return (
    <View className="bg-white rounded-xl p-4 m-2 shadow-lg">
      <View className="flex-row">
        {/* Hình sách */}
        <Image
          source={{
            uri: "https://media.iuh.edu.vn/Media/2_sviuh/Images/logo-svd516f114-e-e.png",
          }}
          className="w-20 h-28 rounded-lg mr-4"
          resizeMode="cover"
        />

        {/* Nội dung sách */}
        <View className="flex-1 justify-between">
          <View>
            <Text className="text-lg font-bold text-gray-900">
              {book.title}
            </Text>
            <Text className="text-gray-500 mt-1">{book.author}</Text>
            <Text className="text-gray-600 mt-2 line-clamp-3">
              {book.description}
            </Text>
          </View>

          {/* Giá và tags */}
          <View className="flex-row justify-between items-center mt-3">
            <Text className="text-green-600 font-bold text-base">
              {book.price} VND
            </Text>
            <View className="flex-row flex-wrap">
              {book.tags.slice(0, 3).map((tag, index) => (
                <View
                  key={index}
                  className="bg-gray-200 px-2 py-1 rounded-full mr-1 mb-1"
                >
                  <Text className="text-xs text-gray-700">{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
      <View className="flex-row justify-end gap-2 mt-2">
        <Pressable
          className="p-2 bg-amber-700 rounded-2xl"
          onPress={handleDelete}
        >
          Xóa
        </Pressable>
        <Pressable className="p-2 bg-blue-200 rounded-2xl" onPress={() => router.push(`/form?id=${book.id}`)}>Sửa</Pressable>
      </View>
    </View>
  );
};

export default BookItem;
