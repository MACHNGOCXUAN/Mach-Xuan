import { useAppDispatch } from "@/core/store";
import { Book } from "@/core/types";
import { useFetch } from "@/core/useFetch";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { ScrollView, View } from "react-native";
import {
  TextInput,
  Button,
  Text,
  Checkbox,
  RadioButton,
  Card,
} from "react-native-paper";

const TAGS = ["Fiction", "Adventure", "Science", "Technology"];
const LANGUAGES = ["English", "Vietnamese", "French", "Japanese"];

const BookForm = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    author: "",
    price: "",
    stock: "",
    tags: [] as string[],
    language: "",
  });

  const { id } = useLocalSearchParams<{ id: string }>();

  const toggleTag = (tag: string) => {
    if (form.tags.includes(tag)) {
      setForm({ ...form, tags: form.tags.filter((t) => t !== tag) });
    } else {
      setForm({ ...form, tags: [...form.tags, tag] });
    }
  };

  const { isLoading, post, get, put } = useFetch(
    "https://67c83c700acf98d0708588de.mockapi.io/api/v1"
  );
  const dispatch = useAppDispatch();
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      if (id) {
        get<Book>(`/movies/${id}`).then((res) =>
          setForm({
            ...res,
            price: res?.price.toString() || "",
            stock: res?.stock.toString() || "",
            tags: res?.tags || [],
            language: res?.language || "",
          })
        );
      }
    }, [id])
  );

  const handleSubmit = () => {
    const data = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    if (id) {
      put(`/movies/${id}`, data).then((res) => {
        console.log("Book updated: ", res);
      });
    } else {
      post("/movies", data).then((res) => {
        console.log("Book added: ", res);
      });
    }

    setForm({
      title: "",
      description: "",
      author: "",
      price: "",
      stock: "",
      tags: [] as string[],
      language: "",
    });

    router.push("/(home)");
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <Text
        variant="headlineMedium"
        style={{ marginBottom: 16, textAlign: "center" }}
      >
        Thông tin sách
      </Text>

      <Card style={{ padding: 16, marginBottom: 16 }}>
        <TextInput
          label="Tiêu đề"
          value={form.title}
          onChangeText={(text) => setForm({ ...form, title: text })}
          mode="outlined"
          style={{ marginBottom: 12 }}
        />
        <TextInput
          label="Mô tả"
          value={form.description}
          onChangeText={(text) => setForm({ ...form, description: text })}
          mode="outlined"
          multiline
          numberOfLines={3}
          style={{ marginBottom: 12 }}
        />
        <TextInput
          label="Tác giả"
          value={form.author}
          onChangeText={(text) => setForm({ ...form, author: text })}
          mode="outlined"
          style={{ marginBottom: 12 }}
        />
        <TextInput
          label="Giá"
          value={form.price}
          onChangeText={(text) => setForm({ ...form, price: text })}
          keyboardType="numeric"
          mode="outlined"
          style={{ marginBottom: 12 }}
        />
        <TextInput
          label="Số lượng"
          value={form.stock}
          onChangeText={(text) => setForm({ ...form, stock: text })}
          keyboardType="numeric"
          mode="outlined"
          style={{ marginBottom: 12 }}
        />

        <Text variant="titleMedium" style={{ marginBottom: 8 }}>
          Tags
        </Text>
        {TAGS.map((tag) => (
          <Checkbox.Item
            key={tag}
            label={tag}
            status={form.tags.includes(tag) ? "checked" : "unchecked"}
            onPress={() => toggleTag(tag)}
          />
        ))}

        <Text variant="titleMedium" style={{ marginTop: 12, marginBottom: 8 }}>
          Ngôn ngữ
        </Text>
        <RadioButton.Group
          onValueChange={(value) => setForm({ ...form, language: value })}
          value={form.language}
        >
          {LANGUAGES.map((lang) => (
            <RadioButton.Item key={lang} label={lang} value={lang} />
          ))}
        </RadioButton.Group>
      </Card>

      <Button mode="contained" onPress={handleSubmit}>
        Thêm mới
      </Button>
    </ScrollView>
  );
};

export default BookForm;
