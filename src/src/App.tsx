
import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import AnimatedSplash from "@/components/AnimatedSplash";
import Home from "@/screens/Home";
import Log from "@/screens/Log";
import Trends from "@/screens/Trends";
import Workouts from "@/screens/Workouts";
import Coach from "@/screens/Coach";
import Profile from "@/screens/Profile";
import { neon } from "@/theme";
import { initDb } from "@/lib/db";
import { StatusBar } from "expo-status-bar";

type Tab = "Home"|"Log"|"Trends"|"Workouts"|"Coach"|"Profile";

export default function App() {
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("Home");

  useEffect(() => { initDb(); setTimeout(()=>setReady(true), 200); }, []);

  if (!ready) return <AnimatedSplash onDone={() => setReady(true)} />;

  return (
    <SafeAreaView style={{ flex:1, backgroundColor: neon.bg }}>
      <StatusBar style="light"/>
      <View style={{ flex:1 }}>
        {tab === "Home" && <Home />}
        {tab === "Log" && <Log />}
        {tab === "Trends" && <Trends />}
        {tab === "Workouts" && <Workouts />}
        {tab === "Coach" && <Coach />}
        {tab === "Profile" && <Profile />}
      </View>
      <View style={styles.nav}>
        {(["Home","Log","Trends","Workouts","Coach","Profile"] as Tab[]).map(k => (
          <TouchableOpacity key={k} onPress={() => setTab(k)} style={[styles.navBtn, tab===k && styles.active]}>
            <Text style={[styles.navText, tab===k && styles.activeText]}>{k}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  nav: { flexDirection:"row", justifyContent:"space-between", padding:8, backgroundColor:"#0C1022", borderTopColor:"rgba(255,255,255,0.06)", borderTopWidth:1 },
  navBtn: { flex:1, padding:12, alignItems:"center", borderRadius:12 },
  navText: { color:"#8EA4D2", fontWeight:"700" },
  active: { backgroundColor:"#111635" },
  activeText: { color: neon.text }
});
