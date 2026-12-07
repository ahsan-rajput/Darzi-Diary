import React from 'react';
import { Stack } from 'expo-router';
import { LangProvider } from '../i18n';

// Root layout: wraps the whole app in the language provider and holds the stack.
// Every file inside src/app/ is a screen. The stack puts detail screens over the tabs.
export default function RootLayout() {
  return (
    <LangProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </LangProvider>
  );
}
