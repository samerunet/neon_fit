
import React, { useEffect, useRef } from "react";
import { View, Text, Animated, Easing, StyleSheet } from "react-native";
import Svg, { Path, LinearGradient, Stop, Defs } from "react-native-svg";
import { neon } from "@/theme";

export default function AnimatedSplash({ onDone }: { onDone: () => void }) {
  const t = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: 1800, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(() => {
      setTimeout(onDone, 400);
    });
  }, []);

  const translate = t.interpolate({ inputRange: [0, 1], outputRange: [40, 0] });
  const opacity = t;

  return (
    <View style={styles.wrap}>
      <View style={styles.logoWrap}>
        <Svg width={180} height={80} viewBox="0 0 180 80">
          <Defs>
            <LinearGradient id="g" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0%" stopColor={neon.glowCyan}/>
              <Stop offset="60%" stopColor={neon.glowPink}/>
              <Stop offset="100%" stopColor={neon.glowLime}/>
            </LinearGradient>
          </Defs>
          <Path d="M10 60 Q40 10, 90 30 T170 25" stroke="url(#g)" strokeWidth="6" fill="none" strokeLinecap="round"/>
          <Path d="M20 70 L160 70" stroke="url(#g)" strokeWidth="3" opacity="0.5"/>
        </Svg>
        <Animated.Text style={[styles.title, { opacity, transform: [{ translateY: translate }] }]}>NEON FIT</Animated.Text>
      </View>
      <View style={styles.lines}>
        {Array.from({length: 8}).map((_,i) => (
          <Animated.View
            key={i}
            style={[styles.line, {
              transform: [{ translateX: t.interpolate({ inputRange:[0,1], outputRange:[-300, 1200] }) }, { translateY: i*8 }],
              opacity: t.interpolate({ inputRange:[0,1], outputRange:[0.1, 0.8] })
            }]}
          />
        ))}
      </View>
      <Text style={styles.subtitle}>loading workouts • nutrition • trends</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex:1, backgroundColor: neon.bg, alignItems:"center", justifyContent:"center" },
  logoWrap: { alignItems:"center", justifyContent:"center" },
  title: { color: neon.text, fontSize: 28, fontWeight: "800", letterSpacing: 4, marginTop: 10 },
  lines: { position:"absolute", top:"60%", left:0, right:0, height:80, overflow:"hidden" },
  line: { position:"absolute", width:220, height:2, backgroundColor: neon.glowCyan, shadowColor: neon.glowCyan, shadowOpacity:0.8, shadowRadius:6, shadowOffset:{width:0,height:0}, borderRadius:2 },
  subtitle: { position:"absolute", bottom: 120, color: neon.sub }
});
