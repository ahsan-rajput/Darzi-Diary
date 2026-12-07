import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useLang } from '../../i18n';
import { Screen, Card, Badge, Btn, Empty, s } from '../../ui';
import { orders, pending, customerName } from '../../data';

function OrderCard({ o }) {
  const { t, row, align } = useLang();
  const router = useRouter();
  return (
    <Card onPress={() => router.push(`/order/${o.id}`)}>
      <View style={[row, s.between2]}><Text style={s.bold}>{customerName(o)}</Text><Badge status={o.status} /></View>
      <Text style={[s.muted, align]}>{t(o.garment)}</Text>
      <View style={[row, s.between2]}>
        <Text style={o.late ? s.red : s.muted}>{t('due')}: {o.due}{o.late ? ` (${t('late')})` : ''}</Text>
        <Text style={s.muted}>{t('rs')} {pending(o)} {t('left')}</Text>
      </View>
    </Card>
  );
}

export default function Home() {
  const { t, align } = useLang();
  const router = useRouter();
  const todayOrders = orders.filter((o) => o.group === 'today');
  const upcomingOrders = orders.filter((o) => o.group === 'upcoming');
  const list = (items) => items.length
    ? items.map((o) => <OrderCard key={o.id} o={o} />)
    : <Empty text={t('nothingHere')} />;
  return (
    <Screen title={t('app')} subtitle={t('today')}
      footer={<View style={s.footer}><Btn label={`+ ${t('newOrder')}`} onPress={() => router.push('/new-order')} /></View>}>
      <ScrollView contentContainerStyle={s.body}>
        {orders.length === 0 ? <Empty text={t('noDeliveries')} /> : (
          <>
            <Text style={[s.section, align]}>{t('today')}</Text>{list(todayOrders)}
            <Text style={[s.section, align]}>{t('upcoming')}</Text>{list(upcomingOrders)}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}
