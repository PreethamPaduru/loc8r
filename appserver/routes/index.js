var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.render('index', { title: 'Eeshanth Reyhanth' });
});

router.get('/location', function(req, res) {
  res.render('index', { title: 'Location info' });
});

router.get('/location/review', function(req, res) {
  res.render('index', { title: 'Review' });
});

router.get('/about', function(req, res) {
  res.render('index', { title: 'about' });
});

module.exports = router;
