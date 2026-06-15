#!/usr/bin/env node
const express = require('express');
const bodyParser = require('body-parser');
const { setupAdminRoutes } = require('./admin-routes');

// Create a wrapper Express app
const wrapper = express();
wrapper.use(bodyParser.json());

// Import the original app
delete require.cache[require.resolve('./dist/index.mjs')];
const originalApp = require('./dist/index.mjs');

// Set up admin routes on the wrapper
setupAdminRoutes(wrapper);

// Mount the original app
wrapper.use(originalApp);

// Listen on port 3000
const PORT = process.env.PORT || 3000;
wrapper.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
