const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data.json');

function readData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (e) {
    return {};
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function setupAdminRoutes(app) {
  // Admin settings endpoints
  app.get('/api/admin/settings', (req, res) => {
    const data = readData();
    res.json(data.settings || {});
  });

  app.put('/api/admin/settings', (req, res) => {
    const data = readData();
    data.settings = req.body;
    writeData(data);
    res.json({ success: true });
  });

  // Solutions endpoints
  app.get('/api/admin/solutions/meta', (req, res) => {
    const data = readData();
    res.json(data.solutions?.meta || {});
  });

  app.put('/api/admin/solutions/meta', (req, res) => {
    const data = readData();
    if (!data.solutions) data.solutions = {};
    data.solutions.meta = req.body;
    writeData(data);
    res.json({ success: true });
  });

  app.get('/api/admin/solutions/items', (req, res) => {
    const data = readData();
    res.json(data.solutions?.items || []);
  });

  app.post('/api/admin/solutions/items', (req, res) => {
    const data = readData();
    if (!data.solutions) data.solutions = {};
    if (!data.solutions.items) data.solutions.items = [];
    const item = { ...req.body, id: Date.now().toString() };
    data.solutions.items.push(item);
    writeData(data);
    res.json(item);
  });

  app.put('/api/admin/solutions/items/:id', (req, res) => {
    const data = readData();
    const items = data.solutions?.items || [];
    const idx = items.findIndex(x => x.id === req.params.id);
    if (idx >= 0) {
      items[idx] = { ...items[idx], ...req.body };
      data.solutions.items = items;
      writeData(data);
      res.json(items[idx]);
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });

  app.delete('/api/admin/solutions/items/:id', (req, res) => {
    const data = readData();
    if (data.solutions) {
      data.solutions.items = (data.solutions.items || []).filter(x => x.id !== req.params.id);
      writeData(data);
    }
    res.json({ success: true });
  });

  // Doctors endpoints
  app.get('/api/admin/doctors', (req, res) => {
    const data = readData();
    res.json(data.doctors || []);
  });

  app.post('/api/admin/doctors', (req, res) => {
    const data = readData();
    if (!data.doctors) data.doctors = [];
    const doctor = { ...req.body, id: Date.now().toString() };
    data.doctors.push(doctor);
    writeData(data);
    res.json(doctor);
  });

  app.put('/api/admin/doctors/:id', (req, res) => {
    const data = readData();
    const doctors = data.doctors || [];
    const idx = doctors.findIndex(x => x.id === req.params.id);
    if (idx >= 0) {
      doctors[idx] = { ...doctors[idx], ...req.body };
      data.doctors = doctors;
      writeData(data);
      res.json(doctors[idx]);
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });

  app.delete('/api/admin/doctors/:id', (req, res) => {
    const data = readData();
    if (data.doctors) {
      data.doctors = data.doctors.filter(x => x.id !== req.params.id);
      writeData(data);
    }
    res.json({ success: true });
  });

  // Reviews endpoints
  app.get('/api/admin/reviews', (req, res) => {
    const data = readData();
    res.json(data.reviews || []);
  });

  app.post('/api/admin/reviews', (req, res) => {
    const data = readData();
    if (!data.reviews) data.reviews = [];
    const review = { ...req.body, id: Date.now().toString() };
    data.reviews.push(review);
    writeData(data);
    res.json(review);
  });

  app.put('/api/admin/reviews/:id', (req, res) => {
    const data = readData();
    const reviews = data.reviews || [];
    const idx = reviews.findIndex(x => x.id === req.params.id);
    if (idx >= 0) {
      reviews[idx] = { ...reviews[idx], ...req.body };
      data.reviews = reviews;
      writeData(data);
      res.json(reviews[idx]);
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });

  app.delete('/api/admin/reviews/:id', (req, res) => {
    const data = readData();
    if (data.reviews) {
      data.reviews = data.reviews.filter(x => x.id !== req.params.id);
      writeData(data);
    }
    res.json({ success: true });
  });

  // Blog endpoints
  app.get('/api/admin/blog', (req, res) => {
    const data = readData();
    res.json(data.blog || []);
  });

  app.post('/api/admin/blog', (req, res) => {
    const data = readData();
    if (!data.blog) data.blog = [];
    const post = { ...req.body, id: Date.now().toString() };
    data.blog.push(post);
    writeData(data);
    res.json(post);
  });

  app.put('/api/admin/blog/:id', (req, res) => {
    const data = readData();
    const posts = data.blog || [];
    const idx = posts.findIndex(x => x.id === req.params.id);
    if (idx >= 0) {
      posts[idx] = { ...posts[idx], ...req.body };
      data.blog = posts;
      writeData(data);
      res.json(posts[idx]);
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });

  app.delete('/api/admin/blog/:id', (req, res) => {
    const data = readData();
    if (data.blog) {
      data.blog = data.blog.filter(x => x.id !== req.params.id);
      writeData(data);
    }
    res.json({ success: true });
  });

  // Gallery endpoints
  app.get('/api/admin/gallery', (req, res) => {
    const data = readData();
    res.json(data.gallery || []);
  });

  app.post('/api/admin/gallery', (req, res) => {
    const data = readData();
    if (!data.gallery) data.gallery = [];
    const item = { ...req.body, id: Date.now().toString() };
    data.gallery.push(item);
    writeData(data);
    res.json(item);
  });

  app.delete('/api/admin/gallery/:id', (req, res) => {
    const data = readData();
    if (data.gallery) {
      data.gallery = data.gallery.filter(x => x.id !== req.params.id);
      writeData(data);
    }
    res.json({ success: true });
  });

  // Features endpoints
  app.get('/api/admin/features', (req, res) => {
    const data = readData();
    res.json(data.features || []);
  });

  app.post('/api/admin/features', (req, res) => {
    const data = readData();
    if (!data.features) data.features = [];
    const feature = { ...req.body, id: Date.now().toString() };
    data.features.push(feature);
    writeData(data);
    res.json(feature);
  });

  app.put('/api/admin/features/:id', (req, res) => {
    const data = readData();
    const features = data.features || [];
    const idx = features.findIndex(x => x.id === req.params.id);
    if (idx >= 0) {
      features[idx] = { ...features[idx], ...req.body };
      data.features = features;
      writeData(data);
      res.json(features[idx]);
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });

  app.delete('/api/admin/features/:id', (req, res) => {
    const data = readData();
    if (data.features) {
      data.features = data.features.filter(x => x.id !== req.params.id);
      writeData(data);
    }
    res.json({ success: true });
  });

  // Services endpoints
  app.get('/api/admin/services', (req, res) => {
    const data = readData();
    res.json(data.services || []);
  });

  app.post('/api/admin/services', (req, res) => {
    const data = readData();
    if (!data.services) data.services = [];
    const service = { ...req.body, id: Date.now().toString() };
    data.services.push(service);
    writeData(data);
    res.json(service);
  });

  app.put('/api/admin/services/:id', (req, res) => {
    const data = readData();
    const services = data.services || [];
    const idx = services.findIndex(x => x.id === req.params.id);
    if (idx >= 0) {
      services[idx] = { ...services[idx], ...req.body };
      data.services = services;
      writeData(data);
      res.json(services[idx]);
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });

  app.delete('/api/admin/services/:id', (req, res) => {
    const data = readData();
    if (data.services) {
      data.services = data.services.filter(x => x.id !== req.params.id);
      writeData(data);
    }
    res.json({ success: true });
  });
}

module.exports = { setupAdminRoutes };
