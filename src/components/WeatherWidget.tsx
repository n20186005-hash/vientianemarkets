import React from 'react';
import { Cloud } from 'lucide-react';

const labels = {
  lo: 'ພະຍາກອນອາກາດວຽງຈັນ',
  en: 'Vientiane forecast',
  th: 'พยากรณ์อากาศเวียงจันทน์',
  zh: '万象天气预报',
};

export default function WeatherWidget({ lang }: { lang: keyof typeof labels }) {
  return (
    <a href="https://worldweather.wmo.int/en/country.html?countryCode=121&prefix=P"
       className="inline-flex items-center gap-3 bg-slate-900/80 backdrop-blur-md border border-slate-700 p-4 rounded-2xl shadow-lg text-white hover:underline">
      <Cloud aria-hidden="true" className="w-8 h-8 text-blue-300" />
      <span>{labels[lang]} · DMH / WMO ↗</span>
    </a>
  );
}
