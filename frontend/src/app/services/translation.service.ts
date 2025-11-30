import { Injectable } from '@angular/core';
import { SettingsService } from './settings.service';

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private translations: Translations = {
    vi: {
      // Navigation
      'nav.dashboard': 'Dashboard',
      'nav.expenses': 'Chi tiêu',
      'nav.profile': 'Hồ sơ',
      'nav.logout': 'Đăng xuất',
      
      // Auth
      'auth.welcome': 'Chào mừng trở lại',
      'auth.subtitle': 'Đăng nhập để quản lý chi tiêu của bạn',
      'auth.register.title': 'Tạo tài khoản mới',
      'auth.register.subtitle': 'Đăng ký để bắt đầu quản lý chi tiêu',
      'auth.email': 'Email',
      'auth.password': 'Mật khẩu',
      'auth.confirmPassword': 'Xác nhận mật khẩu',
      'auth.login': 'Đăng nhập',
      'auth.register': 'Đăng ký',
      'auth.hasAccount': 'Đã có tài khoản?',
      'auth.noAccount': 'Chưa có tài khoản?',
      'auth.loginLink': 'Đăng nhập',
      'auth.registerLink': 'Đăng ký ngay',
      
      // Dashboard
      'dashboard.title': 'Dashboard',
      'dashboard.subtitle': 'Tổng quan chi tiêu của bạn',
      'dashboard.total': 'Tổng chi tiêu',
      'dashboard.count': 'Số giao dịch',
      'dashboard.average': 'Trung bình',
      'dashboard.byCategory': 'Chi tiêu theo danh mục',
      'dashboard.addExpense': 'Thêm chi tiêu',
      'dashboard.viewAll': 'Xem tất cả chi tiêu',
      'dashboard.noData': 'Chưa có dữ liệu',
      'dashboard.noDataDesc': 'Bắt đầu bằng cách thêm chi tiêu đầu tiên của bạn',
      
      // Expenses
      'expenses.title': 'Quản lý Chi tiêu',
      'expenses.subtitle': 'Theo dõi và quản lý tất cả chi tiêu của bạn',
      'expenses.add': 'Thêm chi tiêu mới',
      'expenses.edit': 'Sửa chi tiêu',
      'expenses.new': 'Thêm chi tiêu mới',
      'expenses.category': 'Danh mục',
      'expenses.all': 'Tất cả',
      'expenses.fromDate': 'Từ ngày',
      'expenses.toDate': 'Đến ngày',
      'expenses.noExpenses': 'Chưa có chi tiêu nào',
      'expenses.noExpensesDesc': 'Bắt đầu bằng cách thêm chi tiêu đầu tiên của bạn',
      'expenses.amount': 'Số tiền',
      'expenses.description': 'Mô tả',
      'expenses.date': 'Ngày',
      'expenses.save': 'Lưu',
      'expenses.cancel': 'Hủy',
      'expenses.update': 'Cập nhật',
      'expenses.delete': 'Xóa',
      'expenses.edit': 'Sửa',
      
      // Profile
      'profile.title': 'Hồ sơ của tôi',
      'profile.subtitle': 'Quản lý thông tin cá nhân và cài đặt',
      'profile.personal': 'Thông tin cá nhân',
      'profile.settings': 'Cài đặt',
      'profile.fullName': 'Họ và tên',
      'profile.phone': 'Số điện thoại',
      'profile.address': 'Địa chỉ',
      'profile.currency': 'Tiền tệ',
      'profile.language': 'Ngôn ngữ',
      'profile.budget': 'Ngân sách hàng tháng',
      'profile.update': 'Cập nhật hồ sơ',
      'profile.saveSettings': 'Lưu cài đặt',
      'profile.updateSuccess': 'Cập nhật thành công',
      
      // Categories
      'category.food': 'Ăn uống',
      'category.transport': 'Giao thông',
      'category.shopping': 'Mua sắm',
      'category.entertainment': 'Giải trí',
      'category.health': 'Y tế',
      'category.education': 'Giáo dục',
      'category.bills': 'Hóa đơn',
      'category.other': 'Khác'
    },
    en: {
      // Navigation
      'nav.dashboard': 'Dashboard',
      'nav.expenses': 'Expenses',
      'nav.profile': 'Profile',
      'nav.logout': 'Logout',
      
      // Auth
      'auth.welcome': 'Welcome back',
      'auth.subtitle': 'Sign in to manage your expenses',
      'auth.register.title': 'Create new account',
      'auth.register.subtitle': 'Sign up to start managing expenses',
      'auth.email': 'Email',
      'auth.password': 'Password',
      'auth.confirmPassword': 'Confirm Password',
      'auth.login': 'Sign in',
      'auth.register': 'Sign up',
      'auth.hasAccount': 'Already have an account?',
      'auth.noAccount': "Don't have an account?",
      'auth.loginLink': 'Sign in',
      'auth.registerLink': 'Sign up now',
      
      // Dashboard
      'dashboard.title': 'Dashboard',
      'dashboard.subtitle': 'Overview of your expenses',
      'dashboard.total': 'Total Expenses',
      'dashboard.count': 'Transactions',
      'dashboard.average': 'Average',
      'dashboard.byCategory': 'Expenses by Category',
      'dashboard.addExpense': 'Add Expense',
      'dashboard.viewAll': 'View All Expenses',
      'dashboard.noData': 'No data yet',
      'dashboard.noDataDesc': 'Start by adding your first expense',
      
      // Expenses
      'expenses.title': 'Manage Expenses',
      'expenses.subtitle': 'Track and manage all your expenses',
      'expenses.add': 'Add New Expense',
      'expenses.edit': 'Edit Expense',
      'expenses.new': 'Add New Expense',
      'expenses.category': 'Category',
      'expenses.all': 'All',
      'expenses.fromDate': 'From Date',
      'expenses.toDate': 'To Date',
      'expenses.noExpenses': 'No expenses yet',
      'expenses.noExpensesDesc': 'Start by adding your first expense',
      'expenses.amount': 'Amount',
      'expenses.description': 'Description',
      'expenses.date': 'Date',
      'expenses.save': 'Save',
      'expenses.cancel': 'Cancel',
      'expenses.update': 'Update',
      'expenses.delete': 'Delete',
      'expenses.edit': 'Edit',
      
      // Profile
      'profile.title': 'My Profile',
      'profile.subtitle': 'Manage personal information and settings',
      'profile.personal': 'Personal Information',
      'profile.settings': 'Settings',
      'profile.fullName': 'Full Name',
      'profile.phone': 'Phone',
      'profile.address': 'Address',
      'profile.currency': 'Currency',
      'profile.language': 'Language',
      'profile.budget': 'Monthly Budget',
      'profile.update': 'Update Profile',
      'profile.saveSettings': 'Save Settings',
      'profile.updateSuccess': 'Update successful',
      
      // Categories
      'category.food': 'Food',
      'category.transport': 'Transport',
      'category.shopping': 'Shopping',
      'category.entertainment': 'Entertainment',
      'category.health': 'Health',
      'category.education': 'Education',
      'category.bills': 'Bills',
      'category.other': 'Other'
    }
  };

  constructor(private settingsService: SettingsService) {}

  translate(key: string): string {
    const language = this.settingsService.getLanguage();
    const langTranslations = this.translations[language] || this.translations['vi'];
    return langTranslations[key] || key;
  }

  get(key: string): string {
    return this.translate(key);
  }
}

