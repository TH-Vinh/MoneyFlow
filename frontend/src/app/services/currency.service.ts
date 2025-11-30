import { Injectable } from '@angular/core';
import { SettingsService } from './settings.service';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  private currencyFormats: { [key: string]: { locale: string; symbol: string } } = {
    'VND': { locale: 'vi-VN', symbol: '₫' },
    'USD': { locale: 'en-US', symbol: '$' },
    'EUR': { locale: 'de-DE', symbol: '€' }
  };

  constructor(private settingsService: SettingsService) {}

  formatCurrency(amount: number): string {
    const currency = this.settingsService.getCurrency();
    const format = this.currencyFormats[currency] || this.currencyFormats['VND'];
    
    return new Intl.NumberFormat(format.locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: currency === 'VND' ? 0 : 2,
      maximumFractionDigits: currency === 'VND' ? 0 : 2
    }).format(amount);
  }

  getCurrencySymbol(): string {
    const currency = this.settingsService.getCurrency();
    const format = this.currencyFormats[currency] || this.currencyFormats['VND'];
    return format.symbol;
  }
}

