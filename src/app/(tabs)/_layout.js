import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useLang } from '../../i18n';
import { colors } from '../../ui';

// Bottom tabs: Home (index), Customers, Payments
export default function TabsLayout() {
  const { t } = useLang();
  const icon = (name) => ({ color, size }) => <Ionicons name={name} size={size} color={color} />;
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary }}>
      <Tabs.Screen name="index" options={{ title: t('home'), tabBarIcon: icon('home-outline') }} />
      <Tabs.Screen name="customers" options={{ title: t('customers'), tabBarIcon: icon('people-outline') }} />
      <Tabs.Screen name="payments" options={{ title: t('payments'), tabBarIcon: icon('cash-outline') }} />
    </Tabs>
  );
}
