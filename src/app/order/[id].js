import React, { useState } from 'react';
import { ScrollView, View, Text, Linking } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useLang } from '../../i18n';
import { Screen, Card, Btn, Empty, s } from '../../ui';
import { orders, pending, customerName, customerPhone } from '../../data';

const steps = ['cutting', 'stitching', 'ready', 'delivered'];

function ShowOrder({ o }) {
  const { t, row, align } = useLang();
  const router = useRouter();
  // Opens the phone's SMS app with a ready message (the tailor still taps send).
  const messageCustomer = () => {
    const phone = customerPhone(o).replace(/\s/g, '');
    Linking.openURL(`sms:${phone}?body=${encodeURIComponent(t('readyMsg'))}`).catch(() => {});
  };
  const [status, setStatus] = useState(o.status); // static: only this screen remembers the new status
  const rs = t('rs');
  return (
    <Screen title={customerName(o)} subtitle={`${t(o.garment)} - ${t('due')}: ${o.due}`} onBack={() => router.back()}
      footer={<View style={[s.footer, { gap: 10 }]}>
        {status === 'ready' ? <Btn label={t('messageCustomer')} onPress={messageCustomer} /> : null}
        <Btn outline label={t('recordPayment')} />
      </View>}>
      <ScrollView contentContainerStyle={s.body}>
        <Card>
          <Text style={[s.muted, align]}>{t('clothType')}</Text>
          <Text style={[s.bold, align]}>{o.cloth}</Text>
          <Text style={[s.muted, align, { marginTop: 6 }]}>{t('designNotes')}</Text>
          <Text style={[s.bold, align]}>{o.notes}</Text>
        </Card>
        <Card>
          <View style={[row, s.between2]}><Text style={s.muted}>{t('total')}</Text><Text style={s.bold}>{rs} {o.total}</Text></View>
          <View style={[row, s.between2]}><Text style={s.muted}>{t('advance')}</Text><Text style={s.bold}>{rs} {o.advance}</Text></View>
          <View style={[row, s.between2]}><Text style={s.muted}>{t('paidLater')}</Text><Text style={s.bold}>{rs} {o.paid}</Text></View>
          <View style={[row, s.between2]}><Text style={s.bold}>{t('pending')}</Text><Text style={s.red}>{rs} {pending(o)}</Text></View>
        </Card>
        <Text style={[s.section, align]}>{t('status')}</Text>
        <View style={[row, { flexWrap: 'wrap', gap: 10 }]}>
          {steps.map((k) => (
            <Btn key={k} label={t(k)} outline={status !== k} style={{ width: '47%' }} onPress={() => setStatus(k)} />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

export default function OrderDetail() {
  const { t } = useLang();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const o = orders.find((x) => x.id === id);
  if (!o) {
    return (
      <Screen title={t('orders')} onBack={() => router.back()}>
        <View style={s.body}><Empty text={t('notFound')} /></View>
      </Screen>
    );
  }
  return <ShowOrder o={o} />;
}
