#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🧹 Resetting development environment...');

// Clear Expo cache
try {
  console.log('📦 Clearing Expo cache...');
  execSync('npx expo install --fix', { stdio: 'inherit' });
} catch (error) {
  console.log('⚠️  Could not run expo install --fix');
}

// Clear Metro cache
try {
  console.log('🚇 Clearing Metro cache...');
  execSync('npx react-native start --reset-cache', { stdio: 'inherit' });
} catch (error) {
  console.log('⚠️  Could not reset Metro cache');
}

// Clear node_modules cache
const nodeModulesPath = path.join(__dirname, '..', 'node_modules', '.cache');
if (fs.existsSync(nodeModulesPath)) {
  console.log('🗑️  Clearing node_modules cache...');
  fs.rmSync(nodeModulesPath, { recursive: true, force: true });
}

// Clear .expo cache
const expoCachePath = path.join(__dirname, '..', '.expo');
if (fs.existsSync(expoCachePath)) {
  console.log('🗑️  Clearing .expo cache...');
  fs.rmSync(expoCachePath, { recursive: true, force: true });
}

console.log('✅ Development environment reset complete!');
console.log('🚀 You can now run: npm start');