// Particle canvas background
(function initParticles() {
    var canvas = document.getElementById('particleCanvas');
    var ctx = canvas.getContext('2d');
    var particles = [];
    var mouseX = -1000, mouseY = -1000;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    for (var i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            size: Math.random() * 2 + 0.5,
            opacity: Math.random() * 0.3 + 0.05,
            color: Math.random() > 0.5 ? '255,107,157' : '196,77,255'
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            // Glow near mouse
            var dx = p.x - mouseX;
            var dy = p.y - mouseY;
            var dist = Math.sqrt(dx * dx + dy * dy);
            var glow = dist < 150 ? (1 - dist / 150) * 0.5 : 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(' + p.color + ',' + (p.opacity + glow) + ')';
            ctx.fill();

            // Draw connections
            for (var j = i + 1; j < particles.length; j++) {
                var p2 = particles[j];
                var d = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
                if (d < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = 'rgba(' + p.color + ',' + (0.06 * (1 - d / 120)) + ')';
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
})();

// Personality compatibility
function personalityScore(p1, p2) {
    if (p1 === p2 && p1 === 'Ambivert') return 80;
    if (p1 === p2) return 65;
    if ((p1 === 'Introvert' && p2 === 'Extrovert') || (p1 === 'Extrovert' && p2 === 'Introvert')) return 75;
    return 85;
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
        'Family': ['Loyalty', 'Stability', 'Church'],
        'Career': ['Freedom', 'Adventure'],
        'Freedom': ['Adventure', 'Career'],
        'Loyalty': ['Family', 'Stability', 'Church'],
        'Adventure': ['Freedom', 'Career'],
        'Stability': ['Family', 'Loyalty', 'Church'],
        'Church': ['Family', 'Loyalty', 'Stability']
    };
    if (compatible[v1] && compatible[v1].indexOf(v2) !== -1) return 78;
    return 40;
}

// Conflict style compatibility
function conflictScore(c1, c2) {
    if (c1 === c2) return 85;
    var good = {
        'Talk it out': ['Compromise quickly'],
        'Compromise quickly': ['Talk it out'],
        'Need space first': ['Compromise quickly', 'Talk it out'],
        'Avoid conflict': ['Compromise quickly']
    };
    if (good[c1] && good[c1].indexOf(c2) !== -1) return 75;
    if (c1 === 'Avoid conflict' && c2 === 'Avoid conflict') return 40;
    if ((c1 === 'Talk it out' && c2 === 'Avoid conflict') || (c1 === 'Avoid conflict' && c2 === 'Talk it out')) return 35;
    return 55;
}

// Name chemistry
function nameChemistry(n1, n2) {
    var combined = (n1 + n2).toLowerCase().replace(/\s/g, '');
    var hash = 0;
    for (var i = 0; i < combined.length; i++) {
        hash = ((hash << 5) - hash) + combined.charCodeAt(i);
        hash = hash & hash;
    }
    return Math.abs(hash % 30) + 35;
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

// Verdict text
function getVerdict(score, name1, name2) {
    if (score >= 85) return name1 + ' and ' + name2 + ' are a match written in the stars. This kind of connection is exceptionally rare.';
    if (score >= 70) return 'There\'s real magic between ' + name1 + ' and ' + name2 + '. This relationship has all the ingredients for lasting love.';
    if (score >= 55) return name1 + ' and ' + name2 + ' have genuine chemistry, but it\'ll take work. The spark is there \u2014 the question is whether both are willing to fan it.';
    if (score >= 40) return 'There\'s some attraction between ' + name1 + ' and ' + name2 + ', but the compatibility gaps are real. Enjoy the ride, but keep expectations grounded.';
    return name1 + ' and ' + name2 + ' might connect better as friends. Not every bond needs to be romantic to be meaningful.';
}

// Prediction engine
function getPrediction(totalScore) {
    if (totalScore >= 85) {
        return {
            icon: '\uD83D\uDC8D',
            outcome: 'Marriage Material',
            description: 'This is a once-in-a-lifetime connection. The chemistry, values, and emotional compatibility all point to a deep, lasting love that could lead to forever.',
            duration: 'A lifetime together. This is the kind of love people write songs about. Expect to grow old side by side, building something beautiful.',
            advice: 'Don\'t overthink it. This connection is rare and real. Be vulnerable, be honest, and let things unfold naturally. You\'ve found something most people spend a lifetime searching for.'
        };
    }
    if (totalScore >= 70) {
        return {
            icon: '\u2764\uFE0F',
            outcome: 'Strong Relationship',
            description: 'Serious potential here. Your compatibility is strong across multiple dimensions. With effort and open communication, this could turn into something truly beautiful.',
            duration: 'Several years to decades. With mutual commitment and growth, this relationship has the foundation to become permanent.',
            advice: 'Communication is your superpower. Keep the conversations going \u2014 the real ones, not just the easy ones. You have a strong foundation, so don\'t be afraid to build on it.'
        };
    }
    if (totalScore >= 55) {
        return {
            icon: '\uD83D\uDD25',
            outcome: 'Passionate but Challenging',
            description: 'The attraction is real and the spark is undeniable, but you\'ll face some genuine challenges. Your differences can either break you or make you stronger.',
            duration: '1\u20134 years is likely, but could become permanent if both partners commit to understanding each other\'s differences.',
            advice: 'Stop trying to change each other. Learn to love your differences instead. When conflict comes (and it will), choose curiosity over criticism. The passion is worth fighting for.'
        };
    }
    if (totalScore >= 40) {
        return {
            icon: '\uD83C\uDF19',
            outcome: 'Short-term Romance',
            description: 'You\'ll have exciting moments together, but long-term compatibility is a real challenge. This might be a chapter, not the whole book \u2014 and that\'s okay.',
            duration: '3\u201312 months of excitement. It\'ll be fun while it lasts, but may naturally fade as initial chemistry wears off.',
            advice: 'Enjoy the present without pressuring the future. Not every relationship needs to last forever to be meaningful. Take the lessons and the memories with you.'
        };
    }
    return {
        icon: '\uD83E\uDD1D',
        outcome: 'Better as Friends',
        description: 'The romantic compatibility is low, but that doesn\'t mean there\'s no connection. Sometimes the strongest bonds aren\'t romantic ones.',
        duration: 'As a romance: weeks to a few months. As friends: potentially a lifetime of genuine connection and support.',
        advice: 'Don\'t force what isn\'t there romantically. A great friendship can be just as fulfilling. Value this connection for what it actually is, not what you wish it was.'
    };
}

// Loading animation
function showLoading() {
    var overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.id = 'loadingOverlay';
    overlay.innerHTML = '<div class="loading-ring"></div><p class="loading-text">Analyzing your compatibility...</p><p class="loading-subtext">Crunching the numbers on love</p>';
    document.body.appendChild(overlay);
}

function hideLoading() {
    var el = document.getElementById('loadingOverlay');
    if (el) el.remove();
}

// Animate number
function animateNumber(el, target) {
    var current = 0;
    var step = Math.ceil(target / 80);
    var interval = setInterval(function() {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(interval);
        }
        el.textContent = current;
    }, 20);
}

// Form submit
document.getElementById('matchForm').addEventListener('submit', function(e) {
    e.preventDefault();

    var name1 = document.getElementById('name1').value.trim();
    var name2 = document.getElementById('name2').value.trim();
    var dob1 = document.getElementById('dob1').value;
    var dob2 = document.getElementById('dob2').value;
    var p1 = document.getElementById('personality1').value;
    var p2 = document.getElementById('personality2').value;
    var l1 = document.getElementById('love1').value;
    var l2 = document.getElementById('love2').value;
    var i1 = document.getElementById('interest1').value;
    var i2 = document.getElementById('interest2').value;
    var v1 = document.getElementById('values1').value;
    var v2 = document.getElementById('values2').value;
    var c1 = document.getElementById('conflict1').value;
    var c2 = document.getElementById('conflict2').value;

    // Calculate scores
    var sPersonality = personalityScore(p1, p2);
    var sLove = loveScore(l1, l2);
    var sInterest = interestScore(i1, i2);
    var sValues = valuesScore(v1, v2);
    var sConflict = conflictScore(c1, c2);
    var sName = nameChemistry(name1, name2);
    var ageFactor = ageGapFactor(dob1, dob2);

    // Weighted total
    var raw = (sPersonality * 0.2) + (sLove * 0.2) + (sInterest * 0.15) + (sValues * 0.2) + (sConflict * 0.15) + (sName * 0.1);
    var total = Math.round(raw * ageFactor);
    total = Math.max(12, Math.min(99, total));

    showLoading();

    setTimeout(function() {
        hideLoading();

        document.getElementById('matchForm').style.display = 'none';
        var results = document.getElementById('results');
        results.classList.remove('hidden');

        // Title
        document.getElementById('resultsTitle').textContent = name1 + ' & ' + name2;

        // Ring
        var circumference = 2 * Math.PI * 85;
        var offset = circumference - (total / 100) * circumference;
        document.getElementById('ringFill').style.strokeDashoffset = offset;
        document.getElementById('ringGlow').style.opacity = '1';
        animateNumber(document.getElementById('ringPercent'), total);

        // Verdict
        document.getElementById('verdict').textContent = getVerdict(total, name1, name2);

        // Breakdown bars
        function setBar(barId, valId, score) {
            setTimeout(function() {
                document.getElementById(barId).style.width = score + '%';
                document.getElementById(valId).textContent = score + '%';
            }, 400);
        }
        setBar('barPersonality', 'valPersonality', sPersonality);
        setBar('barLove', 'valLove', sLove);
        setBar('barInterest', 'valInterest', sInterest);
        setBar('barValues', 'valValues', sValues);
        setBar('barConflict', 'valConflict', sConflict);

        // Predictions
        var pred = getPrediction(total);
        document.getElementById('predIcon').textContent = pred.icon;
        document.getElementById('predOutcome').textContent = pred.outcome;
        document.getElementById('predDescription').textContent = pred.description;
        document.getElementById('predDuration').textContent = pred.duration;
        document.getElementById('predAdvice').textContent = pred.advice;

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 3000);
});

// Share button
document.getElementById('btnShare').addEventListener('click', function() {
    var name1 = document.getElementById('resultsTitle').textContent;
    var percent = document.getElementById('ringPercent').textContent;
    var text = 'I just tested my love compatibility on Love Match! ' + name1 + ' got ' + percent + '% compatibility. Try it yourself!';

    if (navigator.share) {
        navigator.share({ title: 'Love Match Results', text: text });
    } else {
        navigator.clipboard.writeText(text).then(function() {
            var btn = document.getElementById('btnShare');
            btn.textContent = 'Copied!';
            setTimeout(function() { btn.textContent = 'Share Results'; }, 2000);
        });
    }
});

// Retry button
document.getElementById('btnRetry').addEventListener('click', function() {
    document.getElementById('results').classList.add('hidden');
    document.getElementById('matchForm').style.display = '';
    document.getElementById('matchForm').reset();

    document.getElementById('ringFill').style.strokeDashoffset = '534';
    document.getElementById('ringPercent').textContent = '0';
    document.getElementById('ringGlow').style.opacity = '0';

    ['barPersonality', 'barLove', 'barInterest', 'barValues', 'barConflict'].forEach(function(id) {
        document.getElementById(id).style.width = '0%';
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
});
