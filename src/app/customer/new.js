import React, { useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useLang } from '../../i18n';
import { Screen, Btn, Field, s } from '../../ui';
import { garmentFields } from '../../data';

// Empty form to add a customer (static: Save just goes back).
export default function AddCustomer() {
  const { t, row, align } = useLang();
  const router = useRouter();
  const [garment, setGarment] = useState('kameez');
  return (
    <Screen title={t('addCustomer')} onBack={() => router.back()}
      footer={<View style={s.footer}><Btn label={t('save')} onPress={() => router.back()} /></View>}>
      <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
        <Field label={t('name')} />
        <Field label={t('phone')} keyboardType="phone-pad" />
        <Text style={[s.section, align]}>{t('garment')}</Text>
        <View style={[row, { gap: 10, flexWrap: 'wrap' }]}>
          {Object.keys(garmentFields).map((g) => (
            <Btn key={g} label={t(g)} outline={garment !== g} style={{ flexGrow: 1 }} onPress={() => setGarment(g)} />
          ))}
        </View>
        <Text style={[s.section, align]}>{t(garment)} {t('measurements')}</Text>
        {garmentFields[garment].map((k) => <Field key={k} label={t(k)} keyboardType="numeric" />)}
      </ScrollView>
    </Screen>
  );
}
