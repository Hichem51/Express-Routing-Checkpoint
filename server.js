const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

const workingHoursMiddleware = (req, res, next) => {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    return next();
  }

  return res.status(403).render('closed', {
    title: 'Closed',
    currentPath: req.path,
  });
};

app.use(workingHoursMiddleware);

app.get('/', (req, res) => {
  res.render('home', {
    title: 'Home',
    currentPath: req.path,
  });
});

app.get('/services', (req, res) => {
  res.render('services', {
    title: 'Our Services',
    currentPath: req.path,
  });
});

app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact Us',
    currentPath: req.path,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
