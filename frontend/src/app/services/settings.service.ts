import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface AppSettings {
  currency: string;
  language: string;
  budgetLimit: number;
}

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private settingsKey = 'moneyflow_settings';
  private defaultSettings: AppSettings = {
    currency: 'VND',
    language: 'vi',
    budgetLimit: 0
  };

  private settingsSubject = new BehaviorSubject<AppSettings>(this.loadSettings());
  public settings$ = this.settingsSubject.asObservable();

  constructor() {
    // Load settings from localStorage or use defaults
    const settings = this.loadSettings();
    this.settingsSubject.next(settings);
  }

  getSettings(): AppSettings {
    return this.settingsSubject.value;
  }

  updateSettings(settings: Partial<AppSettings>): void {
    const currentSettings = this.getSettings();
    const newSettings = { ...currentSettings, ...settings };
    this.saveSettings(newSettings);
    this.settingsSubject.next(newSettings);
  }

  getCurrency(): string {
    return this.getSettings().currency;
  }

  getLanguage(): string {
    return this.getSettings().language;
  }

  setCurrency(currency: string): void {
    this.updateSettings({ currency });
  }

  setLanguage(language: string): void {
    this.updateSettings({ language });
  }

  private loadSettings(): AppSettings {
    try {
      const stored = localStorage.getItem(this.settingsKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...this.defaultSettings, ...parsed };
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
    return { ...this.defaultSettings };
  }

  private saveSettings(settings: AppSettings): void {
    try {
      localStorage.setItem(this.settingsKey, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }
}

