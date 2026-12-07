import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useLang } from '../../i18n';
import { Screen, Card, Badge, Btn, Empty, s } from '../../ui';
import { customers, orders } from '../../data';

function ShowCustomer({ c }) {
  const { t, row, align } = useLang();
  const router = useRouter();
  const mine = orders.filter((o) => o.customerId === c.id);
  return (
    <Screen title={c.name} subtitle={c.phone} onBack={() => router.back()}
      footer={<View style={[s.footer, row, { gap: 10 }]}>
        <Btn outline label={t('edit')} style={{ flex: 1 }} />
        <Btn label={t('newOrder')} style={{ flex: 1 }}
          onPress={() => router.push({ pathname: '/new-order', params: { customerId: c.id } })} />
      </View>}>
      <ScrollView contentContainerStyle={s.body}>
        <Text style={[s.section, align]}>{t(c.garment)} {t('measurements')}</Text>
        <Card>
          {Object.entries(c.sizes).map(([k, v]) => (
            <View key={k} style={[row, s.between2]}><Text style={s.muted}>{t(k)}</Text><Text style={s.bold}>{v}</Text></View>
          ))}
        </Card>
        <Text style={[s.section, align]}>{t('orders')}</Text>
        {mine.length === 0 ? <Empty text={t('noOrders')} /> : null}
        {mine.map((o) => (
          <Card key={o.id} onPress={() => router.push(`/order/${o.id}`)}>
            <View style={[row, s.between2]}><Text style={s.bold}>{t(o.garment)}</Text><Badge status={o.status} /></View>
            <Text style={[s.muted, align]}>{t('due')}: {o.due}</Text>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}

export default function CustomerDetail() {
  const { t } = useLang();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const c = customers.find((x) => x.id === id);
  if (!c) {
    return (
      <Screen title={t('customers')} onBack={() => router.back()}>
        <View style={s.body}><Empty text={t('notFound')} /></View>
      </Screen>
    );
  }
  return <ShowCustomer c={c} />;
}
