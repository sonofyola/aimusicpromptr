const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔄 Resetting Expo development server...');

try {
  // Clear all caches
  console.log('1. Clearing caches...');
  
  // Clear Expo cache
  if (fs.existsSync('.expo')) {
    execSync('rm -rf .expo', { stdio: 'inherit' });
  }

  // Clear node_modules/.cache
  const cacheDir = path.join('node_modules', '.cache');
  if (fs.existsSync(cacheDir)) {
    execSync('rm -rf node_modules/.cache', { stdio: 'inherit' });
  }

  // Clear Metro cache
  console.log('2. Clearing Metro cache...');
  execSync('npx expo start --clear', { stdio: 'inherit' });

  console.log('✅ Development server reset complete');
  console.log('🚀 Your app should now load without CORS errors');
} catch (error) {
  console.error('❌ Error resetting dev server:', error.message);
  console.log('💡 Try running: npx expo start --clear --tunnel');
}