import React from 'react';
import { View, Text, Pressable, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLang } from './i18n';

export const colors = {
  primary: '#0F6E56', bg: '#FBF6EC', card: '#FFFFFF', border: '#D3D1C7',
  text: '#2C2C2A', muted: '#5F5E5A', red: '#A32D2D',
};

export const badgeColors = {
  cutting: ['#FAEEDA', '#633806'], stitching: ['#E6F1FB', '#0C447C'],
  ready: ['#EAF3DE', '#27500A'], delivered: ['#F1EFE8', '#444441'],
};

// Page wrapper: teal header (with language toggle) + scrollable-ish body
export function Screen({ title, subtitle, onBack, children, footer }) {
  const { t, toggle, row, align } = useLang();
  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <View style={s.header}>
        <View style={[row, s.between]}>
          {onBack ? <Pressable onPress={onBack}><Text style={s.headerBtn}>{t('back')}</Text></Pressable> : <View />}
          <Pressable onPress={toggle}><Text style={s.headerBtn}>{t('toggle')}</Text></Pressable>
        </View>
        <Text style={[s.title, align]}>{title}</Text>
        {subtitle ? <Text style={[s.subtitle, align]}>{subtitle}</Text> : null}
      </View>
      <View style={s.content}>{children}</View>
      {/* The bottom safe area keeps footer buttons clear of the Android navigation bar */}
      {footer ? <SafeAreaView edges={['bottom']} style={{ backgroundColor: colors.bg }}>{footer}</SafeAreaView> : null}
    </SafeAreaView>
  );
}

export const Card = ({ children, onPress }) => (
  <Pressable onPress={onPress} style={s.card}>{children}</Pressable>
);

export function Badge({ status }) {
  const { t } = useLang();
  const [bg, fg] = badgeColors[status] || badgeColors.delivered; // unknown status: neutral grey badge, no crash
  return <View style={[s.badge, { backgroundColor: bg }]}><Text style={{ color: fg, fontSize: 12 }}>{t(status)}</Text></View>;
}

export const Btn = ({ label, onPress, outline, style }) => (
  <Pressable onPress={onPress} style={[s.btn, outline && s.btnOutline, style]}>
    <Text style={[s.btnText, outline && { color: colors.primary }]}>{label}</Text>
  </Pressable>
);

// Message shown when a list has nothing to show
export function Empty({ text }) {
  const { align } = useLang();
  return <Text style={[s.muted, align, { paddingVertical: 8 }]}>{text}</Text>;
}

export function Field({ label, ...props }) {
  const { align } = useLang();
  return (
    <View style={{ marginBottom: 10 }}>
      {label ? <Text style={[s.label, align]}>{label}</Text> : null}
      <TextInput style={[s.input, align]} placeholderTextColor={colors.muted} {...props} />
    </View>
  );
}

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.primary },
  header: { backgroundColor: colors.primary, padding: 16, paddingTop: 8 },
  content: { flex: 1, backgroundColor: colors.bg },
  between: { justifyContent: 'space-between' },
  headerBtn: { color: '#E1F5EE', fontSize: 14 },
  title: { color: '#fff', fontSize: 24, fontWeight: '600', marginTop: 8 },
  subtitle: { color: '#E1F5EE', fontSize: 14, marginTop: 2 },
  body: { padding: 14, gap: 10, backgroundColor: colors.bg },
  card: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 12, gap: 4 },
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12 },
  btn: { backgroundColor: colors.primary, borderRadius: 12, padding: 14, alignItems: 'center' },
  btnOutline: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.primary },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  label: { fontSize: 13, color: colors.muted, marginBottom: 4 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 10, fontSize: 16 },
  section: { fontSize: 15, fontWeight: '600', color: colors.primary, marginTop: 6 },
  between2: { justifyContent: 'space-between', alignItems: 'center' },
  muted: { color: colors.muted },
  bold: { fontWeight: '600', fontSize: 16, color: colors.text },
  red: { color: colors.red, fontWeight: '600' },
  footer: { padding: 14, backgroundColor: colors.bg },
});
