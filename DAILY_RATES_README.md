# Bank Recovery — күнделікті валюта бағамдары

- `src/hooks/useDailyRates.ts` — ExchangeRate-API-ден USD / EUR / RUB бағамдарын алады.
- `src/components/DailyRatesCard.tsx` — 1 USD/EUR/RUB қанша теңге екенін көрсетеді.
- `src/screens/HomeScreen.tsx` — жаңа компонент қосылған.
- Қосымша ашылғанда бағам сұралады. Жаңарту батырмасы арқылы қайта алуға болады.
- API деректері күн сайын жаңарады. Бұл секунд сайынғы биржалық сауда бағасы емес.

## Іске қосу

```bash
npm install
npx expo start --clear
```

Қосымша интернетке қосылған болуы керек. Жеке сервер немесе API кілт қажет емес.
