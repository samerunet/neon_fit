
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { neon } from "@/theme";
import { NeonCard, NeonButton, NeonTitle } from "@/components/Neon";
import { bmi, bodyFat, bmr, tdee, macroPlan } from "@/lib/formulas";

export default function Home() {
  const kg = 84.2, cm = 178, age = 30, sex: "male"|"female" = "male";
  const _bmi = bmi(kg, cm);
  const _bf = bodyFat(_bmi, age, sex);
  const _bmr = bmr(kg, cm, age, sex);
  const _tdee = tdee(_bmr, 1.55);
  const macros = macroPlan(2200, kg);

  return (
    <View style={styles.container}>
      <Text style={styles.hi}>Hi Sami</Text>
      <View style={styles.row}>
        <NeonCard style={{flex:1, marginRight:8}}>
          <NeonTitle>Current weight</NeonTitle>
          <Text style={styles.big}>{kg.toFixed(1)} <Text style={styles.unit}>kg</Text></Text>
          <Text style={styles.sub}>65% to goal</Text>
        </NeonCard>
        <NeonCard style={{flex:1, marginLeft:8}}>
          <NeonTitle>Calories</NeonTitle>
          <Text style={styles.big}>1500 / 2200</Text>
          <Text style={styles.sub}>Daily target</Text>
        </NeonCard>
      </View>

      <NeonCard>
        <NeonTitle>Health stats</NeonTitle>
        <Text style={styles.stats}>BMI {_bmi} • BF {_bf}% • TDEE {_tdee} kcal</Text>
      </NeonCard>

      <View style={{flexDirection:'row'}}>
        <NeonButton title="Add weight" onPress={()=>{}} />
        <View style={{width:12}} />
        <NeonButton title="Log meal" onPress={()=>{}} variant="pink" />
      </View>

      <NeonCard>
        <NeonTitle>Macros</NeonTitle>
        <Text style={styles.stats}>P {macros.proteinG}g • C {macros.carbsG}g • F {macros.fatG}g</Text>
      </NeonCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  hi: { color: neon.text, fontSize: 22, fontWeight: "800", marginBottom: 12 },
  row: { flexDirection: "row", marginBottom: 12 },
  big: { color: neon.text, fontSize: 28, fontWeight: "800", marginTop: 6 },
  unit: { color: neon.sub, fontSize: 18, fontWeight: "600" },
  sub: { color: neon.sub, marginTop: 4 },
  stats: { color: neon.sub, marginTop: 6 }
});
