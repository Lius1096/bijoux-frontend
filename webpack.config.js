// webpack.config.js
const path = require('path');

module.exports = {
  // ... autres configurations ...
  resolve: {
    fallback: {
      http: require.resolve('stream-http'),
      // ajoute d'autres polyfills si nécessaire
    },
  },
};
