
import React from "react";
import { View, Text, StyleSheet, ViewStyle, TextStyle, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { neon } from "@/theme";

export function NeonCard({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return (
    <View style={[styles.card, style]}>
      <LinearGradient colors={["rgba(0,240,255,0.12)", "rgba(255,0,229,0.08)"]} style={StyleSheet.absoluteFillObject} />
      {children}
    </View>
  );
}

export function NeonTitle({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

export function NeonButton({ title, onPress, variant="cyan" }: { title: string; onPress: () => void; variant?: "cyan"|"pink"|"lime" }) {
  const bg = variant === "cyan" ? neon.glowCyan : variant === "pink" ? neon.glowPink : neon.glowLime;
  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, { shadowColor: bg }]}>
      <LinearGradient colors={["#151a33", "#0C1022"]} style={StyleSheet.absoluteFillObject} />
      <Text style={styles.btnText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0C1022",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(0,240,255,0.15)",
  },
  title: { color: neon.text, fontSize: 16, fontWeight: "700" },
  btn: { paddingVertical: 14, borderRadius: 16, alignItems:"center", marginVertical: 6, borderWidth:1, borderColor:"rgba(255,255,255,0.06)" },
  btnText: { color: neon.text, fontWeight: "700", letterSpacing: 1 }
});
