/** babel.config.js */
module.exports = function (api) {
    api.cache(true);
    return {
      presets: ["babel-preset-expo"],
      plugins: [
        // Expo Router plugin first
        "expo-router/babel",
        // NativeWind plugin second
        "nativewind/babel",
      ],
      // ✅ Prevents Babel from parsing node_modules
      ignore: [/node_modules/],
    };
  };
  