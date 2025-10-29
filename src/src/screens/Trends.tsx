
import React from "react";
import { View, Text } from "react-native";
import Svg, { Path, Line } from "react-native-svg";
import { NeonCard, NeonTitle } from "@/components/Neon";
import { neon } from "@/theme";

export default function Trends() {
  const data = [86.3, 85.7, 85.1, 84.9, 84.6, 84.4, 84.2];
  const W = 320, H = 120, pad = 8;
  const mx = Math.max(...data), mn = Math.min(...data);
  const pts = data.map((w, i) => {
    const x = pad + (i * (W - pad*2)) / (data.length - 1);
    const y = pad + ((mx - w) * (H - pad*2)) / (mx - mn || 1);
    return `${i===0?"M":"L"} ${x} ${y}`;
  }).join(" ");

  return (
    <View style={{padding:16}}>
      <NeonCard>
        <NeonTitle>Weight trend</NeonTitle>
        <Svg width="100%" height="140" viewBox={`0 0 ${W} ${H}`}>
          <Path d={pts} stroke={neon.success} strokeWidth={3} fill="none"/>
          <Line x1={pad} x2={W-pad} y1={H-20} y2={H-20} stroke="rgba(255,255,255,0.1)" strokeWidth={1}/>
        </Svg>
      </NeonCard>
    </View>
  );
}
