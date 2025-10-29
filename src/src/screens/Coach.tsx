
import React from 'react';
import { View, Text } from 'react-native';
import { NeonCard, NeonTitle } from '@/components/Neon';
import { neon } from '@/theme';
import { macroPlan } from '@/lib/formulas';

export default function Coach() {
  const macros = macroPlan(2200, 84.2);
  return (
    <View style={{padding:16}}>
      <NeonCard>
        <NeonTitle>Daily targets</NeonTitle>
        <Text style={{color: neon.text, marginTop: 8}}>Calories: 2200</Text>
        <Text style={{color: neon.sub}}>Protein {macros.proteinG}g • Carbs {macros.carbsG}g • Fat {macros.fatG}g</Text>
      </NeonCard>
    </View>
  );
}
