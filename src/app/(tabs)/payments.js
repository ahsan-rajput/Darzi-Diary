import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useLang } from '../../i18n';
import { Screen, Card, Empty, s } from '../../ui';
import { orders, pending, collected, customerName } from '../../data';

export default function Payments() {
  const { t, row, align } = useLang();
  const router = useRouter();
  const unpaid = orders.filter((o) => pending(o) > 0); // only orders that still have money pending
  const grand = unpaid.reduce((sum, o) => sum + pending(o), 0);
  const earned = orders.reduce((sum, o) => sum + collected(o), 0); // money received so far
  return (
    <Screen title={`${t('rs')} ${grand}`} subtitle={t('totalPending')}>
      <ScrollView contentContainerStyle={s.body}>
        <Card>
          <Text style={[s.muted, align]}>{t('monthEarnings')}</Text>
          <Text style={[s.bold, align]}>{t('rs')} {earned} {t('collected')}</Text>
        </Card>
        {unpaid.length === 0 ? <Empty text={t('noPending')} /> : null}
        {unpaid.map((o) => (
          <Card key={o.id} onPress={() => router.push(`/order/${o.id}`)}>
            <View style={[row, s.between2]}>
              <View><Text style={[s.bold, align]}>{customerName(o)}</Text><Text style={[s.muted, align]}>{t(o.garment)}</Text></View>
              <Text style={s.red}>{t('rs')} {pending(o)}</Text>
            </View>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}
