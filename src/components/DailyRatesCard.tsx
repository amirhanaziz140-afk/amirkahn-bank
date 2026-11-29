import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useDailyRates } from '../hooks/useDailyRates';

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$',
  EUR: '€',
  RUB: '₽',
};

const formatKzt = (value: number) =>
  value.toLocaleString('kk-KZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export default function DailyRatesCard() {
  const { rates, updatedAt, loading, error, reload } = useDailyRates();

  return (
    <View style={styles.card}>
      <View style={styles.headingRow}>
        <View>
          <Text style={styles.title}>Күнделікті валюта бағамы</Text>
          <Text style={styles.subtitle}>1 шетел валютасы = теңге</Text>
        </View>
        <Pressable
          accessibilityLabel="Валюта курсын жаңарту"
          onPress={() => void reload()}
          style={styles.refresh}
          disabled={loading}
        >
          <Ionicons name="refresh-outline" size={20} color={colors.primary} />
        </Pressable>
      </View>

      {loading && rates.length === 0 ? (
        <View style={styles.messageRow}>
          <ActivityIndicator color={colors.primary} />
          <Text style={styles.message}>Бағамдар жүктелуде...</Text>
        </View>
      ) : null}

      {rates.map((rate, index) => (
        <View key={rate.code} style={[styles.rateRow, index > 0 && styles.separator]}>
          <View style={styles.rateName}>
            <View style={styles.symbolCircle}>
              <Text style={styles.symbol}>{CURRENCY_SYMBOLS[rate.code]}</Text>
            </View>
            <Text style={styles.code}>{rate.code}</Text>
          </View>
          <Text style={styles.value}>{formatKzt(rate.kztPerUnit)} ₸</Text>
        </View>
      ))}

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {loading && rates.length > 0 ? <Text style={styles.message}>Жаңартылуда...</Text> : null}
      {updatedAt ? (
        <Text style={styles.updated}>API дерегі жаңартылған (UTC): {updatedAt}</Text>
      ) : null}
      <Text style={styles.source}>Дереккөз: ExchangeRate-API · анықтамалық бағам</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginBottom: 20,
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 16,
  },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  title: { fontFamily: fonts.semibold, fontSize: 16, color: colors.text },
  subtitle: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, marginTop: 4 },
  refresh: { padding: 8, backgroundColor: colors.white, borderRadius: 12 },
  messageRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 14 },
  message: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, marginTop: 4 },
  rateRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  separator: { borderTopWidth: 1, borderTopColor: colors.border },
  rateName: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  symbolCircle: { width: 32, height: 32, backgroundColor: colors.white, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  symbol: { fontFamily: fonts.semibold, fontSize: 16, color: colors.primary },
  code: { fontFamily: fonts.medium, fontSize: 14, color: colors.text },
  value: { fontFamily: fonts.semibold, fontSize: 15, color: colors.text },
  updated: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted, marginTop: 9 },
  source: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted, marginTop: 5 },
  error: { fontFamily: fonts.regular, fontSize: 12, color: colors.danger, marginTop: 8 },
});
