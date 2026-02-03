import './style.css'
import { renderHeader, renderFooter } from './components.js';

console.log('GJC Clone Initialized');

// Render Layout
renderHeader();
renderFooter();

// Intersection Observer for Fade-in Animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Only animate once
    }
  });
}, observerOptions);

// Wait for DOM updates from renderHeader/Footer before observing? 
// Actually observing elements in main body is fine.
// But if we had dynamic content in header/footer to observe... no.
document.querySelectorAll('.fade-in-up').forEach(el => {
  observer.observe(el);
});
