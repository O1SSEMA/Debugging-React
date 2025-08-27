#!/usr/bin/env node

console.log('\n🔍 Vérification de l\'installation...\n');

// Vérifier Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion >= 16) {
  console.log('✅ Node.js version:', nodeVersion, '(Compatible)');
} else {
  console.log('❌ Node.js version:', nodeVersion, '(Minimum requis: 16+)');
  process.exit(1);
}

// Vérifier les dépendances
try {
  const packageJson = require('../package.json');
  const dependencies = Object.keys(packageJson.dependencies || {});
  const devDependencies = Object.keys(packageJson.devDependencies || {});
  
  console.log('✅ Dépendances trouvées:');
  console.log('   - React:', dependencies.includes('react') ? '✅' : '❌');
  console.log('   - React-DOM:', dependencies.includes('react-dom') ? '✅' : '❌');
  console.log('   - Webpack:', devDependencies.includes('webpack') ? '✅' : '❌');
  console.log('   - Babel:', devDependencies.includes('@babel/core') ? '✅' : '❌');
} catch (error) {
  console.log('❌ Erreur lors de la lecture du package.json');
}

// Instructions React DevTools
console.log('\n🛠️  Installation React Developer Tools:');
console.log('');
console.log('📱 Extensions de navigateur:');
console.log('   Chrome: https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi');
console.log('   Firefox: https://addons.mozilla.org/en-US/firefox/addon/react-devtools/');
console.log('');
console.log('💻 Application autonome:');
console.log('   npm install -g react-devtools');
console.log('   react-devtools');
console.log('');

// Instructions de démarrage
console.log('🚀 Pour démarrer l\'application:');
console.log('   npm start');
console.log('');
console.log('📚 Documentation:');
console.log('   - README.md : Instructions de base');
console.log('   - DEBUGGING_GUIDE.md : Guide de débogage détaillé');
console.log('   - REACT_DEVTOOLS_GUIDE.md : Guide React DevTools');
console.log('');

console.log('🎯 Objectif: Identifier et corriger 17 problèmes React !');
console.log('💡 Conseil: Commencez par ouvrir React DevTools dans votre navigateur');
console.log('');
console.log('Bon débogage ! 🐛➡️✨');
