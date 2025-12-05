import { View, Text, FlatList, Pressable, TextInput } from "react-native";
import React, { useCallback, useMemo, useState } from "react";
import { useFetch } from "@/core/useFetch";
import {
  addBook,
  setBooks,
  useAppDispatch,
  useAppSelector,
} from "@/core/store";
import { useFocusEffect } from "expo-router";
import { Book } from "@/core/types";
import BookItem from "@/components/BookItem";

const HomePage = () => {
  const { isLoading, get } = useFetch(
    "https://67c83c700acf98d0708588de.mockapi.io/api/v1"
  );
  const dispatch = useAppDispatch();
  const { books } = useAppSelector((state) => state.books);
  const [searchText, setSearchText] = useState("");

  const handleFetchBooks = async () => {
    get<Book[]>("/movies").then((res) => {
      console.log("njknjlnn: ", res);

      dispatch(setBooks(res));
    });
  };

  const filteredBooks = useMemo(() => {
    return books.filter((b) =>
      b.title.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [books, searchText]);

  useFocusEffect(
    useCallback(() => {
      handleFetchBooks();
    }, [])
  );

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View className="flex flex-1">
      <Text className="text-center text-blue-400 font-bold text-2xl p-4 mt-3">
        Danh sách sách hay
      </Text>

      <Text>Tìm kiếm</Text>
      <View className="flex flex-row gap-4 m-3 items-center">
        <TextInput
          className="flex flex-1 p-3 border border-gray-300 rounded-2xl"
          onChangeText={(text) => setSearchText(text)}
        />
      </View>
      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        renderItem={(item) => <BookItem book={item.item} />}
      />
    </View>
  );
};

export default HomePage;
