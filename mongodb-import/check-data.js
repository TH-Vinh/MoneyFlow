// Script để kiểm tra dữ liệu trong MongoDB
// Chạy: mongosh mongodb://localhost:27017 < check-data.js

print('=== Checking MoneyFlow Data ===\n');

// Check Users
print('1. Checking Users in moneyflow_auth...');
use('moneyflow_auth');
const userCount = db.users.countDocuments();
print(`   Total users: ${userCount}`);
if (userCount > 0) {
  print('   Sample users:');
  db.users.find().limit(3).forEach(user => {
    print(`   - ${user.email} (${user.userId})`);
  });
}

// Check Expenses
print('\n2. Checking Expenses in moneyflow_expenses...');
use('moneyflow_expenses');
const expenseCount = db.expenses.countDocuments();
print(`   Total expenses: ${expenseCount}`);
if (expenseCount > 0) {
  print('   Sample expenses:');
  db.expenses.find().limit(3).forEach(expense => {
    print(`   - ${expense.description}: ${expense.amount} VND (User: ${expense.userId})`);
  });
}

// Check Profiles
print('\n3. Checking Profiles in moneyflow_users...');
use('moneyflow_users');
const profileCount = db.userprofiles.countDocuments();
print(`   Total profiles: ${profileCount}`);
if (profileCount > 0) {
  print('   Sample profiles:');
  db.userprofiles.find().limit(3).forEach(profile => {
    print(`   - ${profile.fullName} (${profile.userId})`);
  });
}

print('\n=== Summary ===');
print(`Users: ${userCount}`);
print(`Expenses: ${expenseCount}`);
print(`Profiles: ${profileCount}`);

if (userCount === 0 && expenseCount === 0 && profileCount === 0) {
  print('\n⚠️  No data found! Please import data first.');
}

