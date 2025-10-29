
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { NeonCard, NeonTitle } from '@/components/Neon';
import { getExercises, Exercise } from '@/lib/wger';
import { neon } from '@/theme';

export default function Workouts() {
  const [items, setItems] = useState<Exercise[]>([]);
  useEffect(() => { getExercises(6).then(setItems).catch(()=>{}); }, []);

  return (
    <View style={{padding:16}}>
      <NeonCard>
        <NeonTitle>Exercises (wger)</NeonTitle>
        {items.length===0 ? <Text style={{color: neon.sub, marginTop: 8}}>Loading...</Text> :
          items.map(e => <Text key={e.id} style={{color: neon.text, marginTop: 8}}>• {e.name}</Text>)
        }
      </NeonCard>
    </View>
  );
}
