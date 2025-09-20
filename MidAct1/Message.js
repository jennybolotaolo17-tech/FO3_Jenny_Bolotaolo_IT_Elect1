import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Message({ sender, content, time }) {
  return (
    <View style={styles.messageBox}>
      <Text style={styles.sender}>{sender}</Text>
      <Text style={styles.content}>{content}</Text>
      <Text style={styles.time}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  messageBox: {
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 16,
    backgroundColor: "#e1f5fe",
    borderRadius: 10,
  },
  sender: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#0277bd",
  },
  content: {
    fontSize: 15,
    marginVertical: 4,
    color: "#333",
  },
  time: {
    fontSize: 12,
    color: "#888",
    textAlign: "right",
  },
});