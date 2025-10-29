
import React from 'react';
import { View, Text } from 'react-native';
import { NeonCard, NeonTitle } from '@/components/Neon';
import { neon } from '@/theme';

export default function Profile() {
  return (
    <View style={{padding:16}}>
      <NeonCard>
        <NeonTitle>Profile</NeonTitle>
        <Text style={{color: neon.sub, marginTop: 8}}>Edit your age, height, goals, units, reminders.</Text>
      </NeonCard>
    </View>
  );
}
