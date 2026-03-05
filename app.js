// Floating hearts background
(function createFloatingHearts() {
    var container = document.getElementById('bgHearts');
    for (var i = 0; i < 20; i++) {
        var heart = document.createElement('span');
        heart.className = 'heart';
        heart.textContent = '\u2764';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (12 + Math.random() * 18) + 'px';
        heart.style.animationDuration = (8 + Math.random() * 12) + 's';
        heart.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(heart);
    }
})();

// Add SVG gradient for the ring (needs to be in the SVG)
(function addRingGradient() {
    var svg = document.querySelector('.ring');
    if (!svg) return;
    var defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    var grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    grad.setAttribute('id', 'ringGradient');
    var stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', '#e74c6f');
    var stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', '#f7a1b5');
    grad.appendChild(stop1);
    grad.appendChild(stop2);
    defs.appendChild(grad);
    svg.insertBefore(defs, svg.firstChild);
})();

// Zodiac compatibility matrix
var zodiacCompat = {
    'Aries':       { 'Aries': 50, 'Taurus': 38, 'Gemini': 83, 'Cancer': 42, 'Leo': 97, 'Virgo': 63, 'Libra': 85, 'Scorpio': 50, 'Sagittarius': 93, 'Capricorn': 47, 'Aquarius': 78, 'Pisces': 67 },
    'Taurus':      { 'Aries': 38, 'Taurus': 65, 'Gemini': 33, 'Cancer': 97, 'Leo': 73, 'Virgo': 90, 'Libra': 65, 'Scorpio': 88, 'Sagittarius': 30, 'Capricorn': 97, 'Aquarius': 58, 'Pisces': 85 },
    'Gemini':      { 'Aries': 83, 'Taurus': 33, 'Gemini': 60, 'Cancer': 65, 'Leo': 88, 'Virgo': 68, 'Libra': 93, 'Scorpio': 28, 'Sagittarius': 60, 'Capricorn': 68, 'Aquarius': 85, 'Pisces': 53 },
    'Cancer':      { 'Aries': 42, 'Taurus': 97, 'Gemini': 65, 'Cancer': 75, 'Leo': 35, 'Virgo': 90, 'Libra': 43, 'Scorpio': 94, 'Sagittarius': 53, 'Capricorn': 83, 'Aquarius': 27, 'Pisces': 98 },
    'Leo':         { 'Aries': 97, 'Taurus': 73, 'Gemini': 88, 'Cancer': 35, 'Leo': 60, 'Virgo': 35, 'Libra': 97, 'Scorpio': 58, 'Sagittarius': 93, 'Capricorn': 35, 'Aquarius': 68, 'Pisces': 38 },
    'Virgo':       { 'Aries': 63, 'Taurus': 90, 'Gemini': 68, 'Cancer': 90, 'Leo': 35, 'Virgo': 65, 'Libra': 68, 'Scorpio': 88, 'Sagittarius': 48, 'Capricorn': 95, 'Aquarius': 30, 'Pisces': 88 },
    'Libra':       { 'Aries': 85, 'Taurus': 65, 'Gemini': 93, 'Cancer': 43, 'Leo': 97, 'Virgo': 68, 'Libra': 75, 'Scorpio': 35, 'Sagittarius': 73, 'Capricorn': 55, 'Aquarius': 90, 'Pisces': 88 },
    'Scorpio':     { 'Aries': 50, 'Taurus': 88, 'Gemini': 28, 'Cancer': 94, 'Leo': 58, 'Virgo': 88, 'Libra': 35, 'Scorpio': 58, 'Sagittarius': 28, 'Capricorn': 95, 'Aquarius': 73, 'Pisces': 97 },
    'Sagittarius': { 'Aries': 93, 'Taurus': 30, 'Gemini': 60, 'Cancer': 53, 'Leo': 93, 'Virgo': 48, 'Libra': 73, 'Scorpio': 28, 'Sagittarius': 58, 'Capricorn': 60, 'Aquarius': 90, 'Pisces': 63 },
    'Capricorn':   { 'Aries': 47, 'Taurus': 97, 'Gemini': 68, 'Cancer': 83, 'Leo': 35, 'Virgo': 95, 'Libra': 55, 'Scorpio': 95, 'Sagittarius': 60, 'Capricorn': 75, 'Aquarius': 68, 'Pisces': 88 },
    'Aquarius':    { 'Aries': 78, 'Taurus': 58, 'Gemini': 85, 'Cancer': 27, 'Leo': 68, 'Virgo': 30, 'Libra': 90, 'Scorpio': 73, 'Sagittarius': 90, 'Capricorn': 68, 'Aquarius': 45, 'Pisces': 45 },
    'Pisces':      { 'Aries': 67, 'Taurus': 85, 'Gemini': 53, 'Cancer': 98, 'Leo': 38, 'Virgo': 88, 'Libra': 88, 'Scorpio': 97, 'Sagittarius': 63, 'Capricorn': 88, 'Aquarius': 45, 'Pisces': 60 }
};

// Personality compatibility
function personalityScore(p1, p2) {
    if (p1 === p2 && p1 === 'Ambivert') return 80;
    if (p1 === p2) return 65;
    if ((p1 === 'Introvert' && p2 === 'Extrovert') || (p1 === 'Extrovert' && p2 === 'Introvert')) return 75;
    return 85; // ambivert + anything else
}

// Love language compatibility
function loveScore(l1, l2) {
    if (l1 === l2) return 95;
    var compatible = {
        'Words of Affirmation': ['Quality Time', 'Physical Touch'],
        'Quality Time': ['Words of Affirmation', 'Acts of Service'],
        'Physical Touch': ['Words of Affirmation', 'Quality Time'],
        'Acts of Service': ['Quality Time', 'Receiving Gifts'],
        'Receiving Gifts': ['Acts of Service', 'Words of Affirmation']
    };
    if (compatible[l1] && compatible[l1].indexOf(l2) !== -1) return 75;
    return 50;
}

// Interest compatibility
function interestScore(i1, i2) {
    if (i1 === i2) return 95;
    var groups = [
        ['Sports & Fitness', 'Nature & Outdoors', 'Travel & Adventure'],
        ['Music & Arts', 'Movies & TV', 'Reading & Learning'],
        ['Gaming & Tech', 'Movies & TV'],
        ['Food & Cooking', 'Travel & Adventure']
    ];
    for (var g = 0; g < groups.length; g++) {
        if (groups[g].indexOf(i1) !== -1 && groups[g].indexOf(i2) !== -1) return 75;
    }
    return 45;
}

// Values compatibility
function valuesScore(v1, v2) {
    if (v1 === v2) return 95;
    var compatible = {
        'Family': ['Loyalty', 'Stability'],
        'Career': ['Freedom', 'Adventure'],
        'Freedom': ['Adventure', 'Career'],
        'Loyalty': ['Family', 'Stability'],
        'Adventure': ['Freedom', 'Career'],
        'Stability': ['Family', 'Loyalty']
    };
    if (compatible[v1] && compatible[v1].indexOf(v2) !== -1) return 78;
    return 40;
}

// Name chemistry - simple hash-based bonus
function nameChemistry(n1, n2) {
    var combined = (n1 + n2).toLowerCase().replace(/\s/g, '');
    var hash = 0;
    for (var i = 0; i < combined.length; i++) {
        hash = ((hash << 5) - hash) + combined.charCodeAt(i);
        hash = hash & hash;
    }
    return Math.abs(hash % 30) + 35; // 35-64 range
}

// Age gap factor
function ageGapFactor(dob1, dob2) {
    var d1 = new Date(dob1);
    var d2 = new Date(dob2);
    var gap = Math.abs(d1 - d2) / (1000 * 60 * 60 * 24 * 365.25);
    if (gap <= 3) return 1.0;
    if (gap <= 7) return 0.95;
    if (gap <= 12) return 0.88;
    return 0.8;
}

// Prediction engine
function getPrediction(totalScore) {
    if (totalScore >= 85) {
        return {
            icon: '\uD83D\uDC8D',
            outcome: 'Marriage Material',
            description: 'This is a once-in-a-lifetime connection. You two have the kind of chemistry and compatibility that leads to a deep, lasting love. Wedding bells are in your future.',
            duration: 'A lifetime together. This is the real deal - expect to grow old side by side.',
            advice: 'Don\'t overthink it. This connection is rare. Be open, be honest, and let things flow naturally. You\'ve found something special.'
        };
    }
    if (totalScore >= 70) {
        return {
            icon: '\u2764\uFE0F',
            outcome: 'Strong Relationship',
            description: 'You two have serious potential. There\'s real compatibility here - with effort and communication, this could turn into something beautiful and lasting.',
            duration: 'Several years to decades. With commitment, this could easily become permanent.',
            advice: 'Communication is your superpower. Keep talking, keep listening, and don\'t let small misunderstandings build up. You have a strong foundation.'
        };
    }
    if (totalScore >= 55) {
        return {
            icon: '\uD83D\uDD25',
            outcome: 'Passionate but Challenging',
            description: 'There\'s definite attraction and spark here, but you\'ll face some real challenges. The passion is there - the question is whether you can navigate your differences.',
            duration: '1-4 years. Could last longer if both partners are willing to work on the relationship.',
            advice: 'Focus on understanding your differences rather than trying to change each other. Compromise will be key. The spark is there - just tend the flame carefully.'
        };
    }
    if (totalScore >= 40) {
        return {
            icon: '\uD83C\uDF19',
            outcome: 'Short-term Romance',
            description: 'You might have a fun, exciting ride together, but long-term compatibility is a challenge. Enjoy the moment, but keep your expectations in check.',
            duration: '3-12 months. Fun while it lasts, but may naturally fade.',
            advice: 'Enjoy the present without pressuring the future. If it\'s meant to be more, it will grow naturally. If not, appreciate the experience.'
        };
    }
    return {
        icon: '\uD83D\uDCA8',
        outcome: 'Better as Friends',
        description: 'The romantic compatibility is low, but that doesn\'t mean there\'s no connection. You might be better off as close friends who truly appreciate each other.',
        duration: 'As a romance: a few weeks to months. As friends: potentially forever.',
        advice: 'Don\'t force what isn\'t there romantically. Sometimes the best relationships aren\'t romantic ones. Value the connection for what it is.'
    };
}

// Show loading animation
function showLoading() {
    var overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.id = 'loadingOverlay';
    overlay.innerHTML = '<div class="loading-hearts"><span>\u2764</span><span>\u2764</span><span>\u2764</span></div><p class="loading-text">Calculating your love compatibility...</p>';
    document.body.appendChild(overlay);
}

function hideLoading() {
    var el = document.getElementById('loadingOverlay');
    if (el) el.remove();
}

// Animate number counting
function animateNumber(el, target) {
    var current = 0;
    var step = Math.ceil(target / 60);
    var interval = setInterval(function() {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(interval);
        }
        el.textContent = current;
    }, 25);
}

// Main form handler
document.getElementById('matchForm').addEventListener('submit', function(e) {
    e.preventDefault();

    var name1 = document.getElementById('name1').value.trim();
    var name2 = document.getElementById('name2').value.trim();
    var dob1 = document.getElementById('dob1').value;
    var dob2 = document.getElementById('dob2').value;
    var z1 = document.getElementById('zodiac1').value;
    var z2 = document.getElementById('zodiac2').value;
    var p1 = document.getElementById('personality1').value;
    var p2 = document.getElementById('personality2').value;
    var l1 = document.getElementById('love1').value;
    var l2 = document.getElementById('love2').value;
    var i1 = document.getElementById('interest1').value;
    var i2 = document.getElementById('interest2').value;
    var v1 = document.getElementById('values1').value;
    var v2 = document.getElementById('values2').value;

    // Calculate scores
    var sZodiac = zodiacCompat[z1] ? zodiacCompat[z1][z2] || 50 : 50;
    var sPersonality = personalityScore(p1, p2);
    var sLove = loveScore(l1, l2);
    var sInterest = interestScore(i1, i2);
    var sValues = valuesScore(v1, v2);
    var sName = nameChemistry(name1, name2);
    var ageFactor = ageGapFactor(dob1, dob2);

    // Weighted total
    var raw = (sZodiac * 0.2) + (sPersonality * 0.15) + (sLove * 0.2) + (sInterest * 0.15) + (sValues * 0.2) + (sName * 0.1);
    var total = Math.round(raw * ageFactor);
    total = Math.max(12, Math.min(99, total));

    showLoading();

    setTimeout(function() {
        hideLoading();

        // Hide form, show results
        document.getElementById('matchForm').style.display = 'none';
        var results = document.getElementById('results');
        results.classList.remove('hidden');

        // Title
        document.getElementById('resultsTitle').textContent = name1 + ' & ' + name2;

        // Ring animation
        var circumference = 2 * Math.PI * 85; // ~534
        var offset = circumference - (total / 100) * circumference;
        document.getElementById('ringFill').style.strokeDashoffset = offset;
        animateNumber(document.getElementById('ringPercent'), total);

        // Breakdown bars
        function setBar(barId, valId, score) {
            setTimeout(function() {
                document.getElementById(barId).style.width = score + '%';
                document.getElementById(valId).textContent = score + '%';
            }, 300);
        }
        setBar('barZodiac', 'valZodiac', sZodiac);
        setBar('barPersonality', 'valPersonality', sPersonality);
        setBar('barLove', 'valLove', sLove);
        setBar('barInterest', 'valInterest', sInterest);
        setBar('barValues', 'valValues', sValues);

        // Predictions
        var pred = getPrediction(total);
        document.getElementById('predIcon').textContent = pred.icon;
        document.getElementById('predOutcome').textContent = pred.outcome;
        document.getElementById('predDescription').textContent = pred.description;
        document.getElementById('predDuration').textContent = pred.duration;
        document.getElementById('predAdvice').textContent = pred.advice;

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2500);
});

// Retry button
document.getElementById('btnRetry').addEventListener('click', function() {
    document.getElementById('results').classList.add('hidden');
    document.getElementById('matchForm').style.display = '';
    document.getElementById('matchForm').reset();

    // Reset ring
    document.getElementById('ringFill').style.strokeDashoffset = '534';
    document.getElementById('ringPercent').textContent = '0';

    // Reset bars
    ['barZodiac', 'barPersonality', 'barLove', 'barInterest', 'barValues'].forEach(function(id) {
        document.getElementById(id).style.width = '0%';
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
});
