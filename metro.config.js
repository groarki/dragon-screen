const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Pliki .txt są dołączane do aplikacji jako zasoby (assets/game-info.txt).
config.resolver.assetExts.push('txt');

module.exports = config;
