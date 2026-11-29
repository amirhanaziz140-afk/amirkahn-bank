import { useCallback, useEffect, useState } from 'react';

// Тегін дереккөз: https://www.exchangerate-api.com/docs/free
// Деректер күн сайын жаңарады, минут сайынғы биржалық баға емес.
const API_URL = 'https://open.er-api.com/v6/latest/KZT';

export type CurrencyRate = {
  code: 'USD' | 'EUR' | 'RUB';
  kztPerUnit: number;
};

type ApiResponse = {
  result: string;
  rates?: Record<string, number>;
  time_last_update_utc?: string;
};

export function useDailyRates() {
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [updatedAt, setUpdatedAt] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data: ApiResponse = await response.json();
      if (data.result !== 'success' || !data.rates) {
        throw new Error('API жауап бермеді');
      }

      // Бұл API-да негіз KZT, сондықтан 1 USD = 1 / rates.USD KZT.
      const codes = ['USD', 'EUR', 'RUB'] as const;
      const next = codes.map(code => {
        const unitsPerKzt = data.rates![code];
        if (!unitsPerKzt || unitsPerKzt <= 0) {
          throw new Error(`${code} бағамы табылмады`);
        }
        return { code, kztPerUnit: 1 / unitsPerKzt };
      });

      setRates(next);
      setUpdatedAt(data.time_last_update_utc || '');
    } catch {
      setError('Валюта бағамдарын жүктеу мүмкін болмады. Интернетті тексеріңіз.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Қосымшаның басты беті ашылғанда бір рет сұраныс жасайды.
  useEffect(() => {
    void reload();
  }, [reload]);

  return { rates, updatedAt, loading, error, reload };
}
