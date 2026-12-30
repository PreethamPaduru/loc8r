var express = require('express');
var router = express.Router();

// Sample content keeps the Loc8r demo usable without a database.
var locations = [
  {
    id: 'harbor-cafe',
    name: 'Harbor Cafe',
    address: '12 Market Street',
    distance: '300 m',
    description: 'A relaxed cafe with good coffee, fresh pastries, and plenty of tables.',
    hours: 'Monday–Saturday, 8:00 AM–6:00 PM',
    facilities: ['Free Wi-Fi', 'Power outlets', 'Food and drinks'],
    rating: 4.5,
    reviews: [
      { author: 'Maya', date: '12 May 2026', text: 'Friendly staff and a comfortable place to work.' },
      { author: 'Arjun', date: '8 May 2026', text: 'Great coffee and reliable Wi-Fi.' }
    ]
  },
  {
    id: 'green-room',
    name: 'The Green Room',
    address: '48 Garden Road',
    distance: '650 m',
    description: 'A bright neighbourhood spot for lunch, coffee, or catching up with friends.',
    hours: 'Daily, 9:00 AM–8:00 PM',
    facilities: ['Free Wi-Fi', 'Outdoor seating', 'Food and drinks'],
    rating: 4.2,
    reviews: [
      { author: 'Sam', date: '10 May 2026', text: 'Lovely outdoor seating and a calm atmosphere.' }
    ]
  },
  {
    id: 'corner-brew',
    name: 'Corner Brew',
    address: '5 Station Lane',
    distance: '1.1 km',
    description: 'A small coffee shop close to the station, ideal for a quick stop.',
    hours: 'Monday–Friday, 7:30 AM–5:00 PM',
    facilities: ['Free Wi-Fi', 'Power outlets', 'Takeaway'],
    rating: 4.0,
    reviews: [
      { author: 'Nina', date: '6 May 2026', text: 'Fast service and a nice place to pause.' }
    ]
  }
];

router.get('/', function(req, res) {
  res.render('index', { title: 'Find your place', locations: locations });
});

router.get('/location', function(req, res) {
  res.render('locations', { title: 'Locations', locations: locations });
});

router.get('/location/review', function(req, res) {
  res.render('reviews', { title: 'Reviews', heading: 'Reviews from Loc8r visitors', locations: locations });
});

router.get('/location/:id/review', function(req, res, next) {
  var place = locations.find(function(location) { return location.id === req.params.id; });
  if (!place) return next();
  res.render('reviews', {
    title: place.name + ' reviews',
    heading: place.name + ' reviews',
    locations: [place]
  });
});

router.get('/location/:id', function(req, res, next) {
  var place = locations.find(function(location) { return location.id === req.params.id; });
  if (!place) return next();
  res.render('location', { title: place.name, place: place });
});

router.get('/about', function(req, res) {
  res.render('about', { title: 'About Loc8r' });
});

module.exports = router;
