import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Comment({ username, text }) {
  return (
    <View style={styles.commentBox}>
      <Text style={styles.username}>{username}</Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  commentBox: {
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 16,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
  },
  username: {
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 4,
    color: "#333",
  },
  text: {
    fontSize: 14,
    color: "#555",
  },
});