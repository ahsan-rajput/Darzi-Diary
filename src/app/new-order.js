import React, { useState } from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useLang } from '../i18n';
import { Screen, Btn, Field, s, colors } from '../ui';
import { customers, garmentFields } from '../data';

// Pick a garment and its basic measurement template appears (length, sleeve, ghera...).
// The tailor only types the numbers, and can add extra measurements of their own. If we came from a customer's page, that
// customer's saved sizes are filled in already. (Static: Save just goes back.)
export default function NewOrder() {
  const { t, row, align } = useLang();
  const router = useRouter();
  const { customerId } = useLocalSearchParams(); // sent by the customer page, empty when coming from Home
  const [pickedId, setPickedId] = useState(customerId || null); // the tailor can also pick the customer here
  const customer = customers.find((c) => c.id === pickedId);
  const [garment, setGarment] = useState(customer?.garment || 'kameez');
  const saved = customer && customer.garment === garment ? customer.sizes : {};
  const [extras, setExtras] = useState([]); // extra measurements: [{ id, name, value }]

  const pickCustomer = (c) => { setPickedId(c.id); setGarment(c.garment); };

  const addExtra = () => setExtras((list) => [...list, { id: `${Date.now()}-${list.length}`, name: '', value: '' }]);
  const changeExtra = (id, key, text) => setExtras((list) => list.map((x) => (x.id === id ? { ...x, [key]: text } : x)));
  const removeExtra = (id) => setExtras((list) => list.filter((x) => x.id !== id));

  return (
    <Screen title={t('newOrder')} onBack={() => router.back()}
      footer={<View style={s.footer}><Btn label={t('saveOrder')} onPress={() => router.back()} /></View>}>
      <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
        <Text style={[s.section, align]}>{t('customer')}</Text>
        <View style={[row, { gap: 10, flexWrap: 'wrap' }]}>
          {customers.map((c) => (
            <Btn key={c.id} label={c.name} outline={pickedId !== c.id} style={{ flexGrow: 1 }} onPress={() => pickCustomer(c)} />
          ))}
        </View>

        <Text style={[s.section, align]}>{t('garment')}</Text>
        <View style={[row, { gap: 10, flexWrap: 'wrap' }]}>
          {Object.keys(garmentFields).map((g) => (
            <Btn key={g} label={t(g)} outline={garment !== g} style={{ flexGrow: 1 }} onPress={() => setGarment(g)} />
          ))}
        </View>

        <Text style={[s.section, align]}>{t(garment)} {t('measurements')}</Text>
        {garmentFields[garment].map((k) => (
          <Field key={`${pickedId}-${garment}-${k}`} label={t(k)} keyboardType="numeric"
            defaultValue={saved[k] !== undefined ? String(saved[k]) : ''} />
        ))}

        {extras.map((x) => (
          <View key={x.id} style={[row, { gap: 8, alignItems: 'flex-start' }]}>
            <View style={{ flex: 2 }}>
              <Field placeholder={t('extraName')} value={x.name} onChangeText={(text) => changeExtra(x.id, 'name', text)} />
            </View>
            <View style={{ flex: 1 }}>
              <Field placeholder={t('extraValue')} keyboardType="numeric" value={x.value} onChangeText={(text) => changeExtra(x.id, 'value', text)} />
            </View>
            <Pressable onPress={() => removeExtra(x.id)} style={{ padding: 10 }}>
              <Text style={{ color: colors.red, fontSize: 18 }}>✕</Text>
            </Pressable>
          </View>
        ))}
        <Btn outline label={t('addExtra')} onPress={addExtra} />

        <Field label={t('clothType')} placeholder="Wash and wear, grey" />
        <Field label={t('designNotes')} placeholder="Collar band, side pockets" multiline />
        <Field label={t('deliveryDate')} placeholder="DD-MM-YYYY" />
        <View style={[row, { gap: 10 }]}>
          <View style={{ flex: 1 }}><Field label={t('totalAmount')} placeholder="4500" keyboardType="numeric" /></View>
          <View style={{ flex: 1 }}><Field label={t('advance')} placeholder="2000" keyboardType="numeric" /></View>
        </View>
      </ScrollView>
    </Screen>
  );
}
