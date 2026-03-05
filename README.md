# Love Match - Compatibility Calculator

A fun web app where you enter your info and your crush's info, and it calculates how compatible you two are. It gives you a percentage score, a full breakdown of different compatibility areas, and predicts whether the relationship will last, fizzle out, or end in marriage.

## What It Does

- You fill out a form with details about yourself and the person you like (personality type, love language, interests, values, conflict style, etc.)
- The app runs everything through a compatibility algorithm and gives you:
  - **Overall compatibility percentage** with an animated ring
  - **Category breakdown** showing scores for personality fit, love language, shared interests, core values, and conflict handling
  - **Relationship prediction** - whether it's marriage material, a strong relationship, passionate but challenging, short-term, or better as friends
  - **Timeline prediction** - how long the relationship is likely to last
  - **Personalized advice** based on your results
- You can share your results or try another match

## How It Was Built

Built with **vanilla HTML, CSS, and JavaScript** - no frameworks, no libraries, no dependencies.

- **HTML** - Semantic structure with two-panel form layout and a results section
- **CSS** - Dark theme with glassmorphism cards, gradient accents, animated particle background, responsive design that keeps both cards side by side even on mobile
- **JavaScript** - All the compatibility logic runs client-side:
  - Weighted scoring algorithm across 6 categories (personality, love language, interests, values, conflict style, name chemistry)
  - Age gap factor that adjusts the final score
  - Interactive particle canvas with mouse-reactive glow effects
  - Animated score ring and progress bars
  - Native Web Share API for sharing results

## Tech Stack

- HTML5
- CSS3 (animations, gradients, backdrop-filter, grid, flexbox)
- Vanilla JavaScript (Canvas API, Web Share API)
- No build tools, no npm, no frameworks

## Live Demo

**https://love-match-brown.vercel.app**

## Run Locally

Just open `index.html` in your browser. That's it.

## Deploy

Deployed on Vercel. Push to GitHub and run `vercel --prod` to redeploy.

## Disclaimer

This is for entertainment purposes only. Love is what you make it.
