import React, { useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useLang } from '../../i18n';
import { Screen, Card, Btn, Field, Empty, s } from '../../ui';
import { customers } from '../../data';

export default function Customers() {
  const { t, row, align } = useLang();
  const router = useRouter();
  const [search, setSearch] = useState('');
  const shown = customers.filter((c) => c.name.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <Screen title={t('customers')}
      footer={<View style={s.footer}><Btn label={`+ ${t('addCustomer')}`} onPress={() => router.push('/customer/new')} /></View>}>
      <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
        <Field placeholder={t('searchName')} value={search} onChangeText={setSearch} />
        {shown.length === 0 ? <Empty text={t(customers.length === 0 ? 'noCustomers' : 'noMatch')} /> : null}
        {shown.map((c) => (
          <Card key={c.id} onPress={() => router.push(`/customer/${c.id}`)}>
            <View style={[row, s.between2]}>
              <View><Text style={[s.bold, align]}>{c.name}</Text><Text style={[s.muted, align]}>{c.phone}</Text></View>
              <Text style={s.muted}>{t(c.garment)}</Text>
            </View>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}
