const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);
  
  // Add CORS headers for development
  if (config.devServer) {
    config.devServer.headers = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization',
    };
    
    // Allow all hosts
    config.devServer.allowedHosts = 'all';
    
    // Disable host checking
    config.devServer.disableHostCheck = true;
  }
  
  return config;
};
