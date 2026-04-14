document.addEventListener('DOMContentLoaded', () => {

    // Fetch user info for the greeting
    fetch('getUser.php')
        .then(response => response.json())
        .then(data => {
            const isAuthPage = document.getElementById('login-form') !== null;
            
            if (data.status === 'logged_in') {
                if (isAuthPage) {
                    // Redirect away from login if already logged in
                    window.location.href = 'home.html';
                }
                const greetingContainer = document.getElementById('dynamic-greeting-container');
                if (greetingContainer) {
                    greetingContainer.innerHTML = `<span id="dynamic-greeting">Hello <span style="color:var(--accent-primary)">${data.user}</span>!</span>`;
                }
            } else {
                if (!isAuthPage) {
                    // Redirect to login if trying to access secure pages without logging in
                    window.location.href = 'index.html';
                }
            }
        })
        .catch(err => console.error("Error fetching user data:", err));

    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation to elements with .animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)';
        observer.observe(el);
    });

    // Savings Calculator Logic
    const salaryInput = document.getElementById('annual-salary');
    const calcBtn = document.getElementById('calculate-btn');
    
    if (calcBtn && salaryInput) {
        calcBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const salary = parseFloat(salaryInput.value);
            
            if (isNaN(salary) || salary <= 0) {
                alert("Please enter a valid annual salary.");
                return;
            }

            const monthly = salary / 12;
            
            // 50-30-20 Rule calculations
            const needs = monthly * 0.5;
            const wants = monthly * 0.3;
            const savings = monthly * 0.2;
            
            // Suggest an emergency fund goal (3-6 months of needs)
            const emergencyGoalMin = needs * 3;
            const emergencyGoalMax = needs * 6;

            // Update DOM
            const formatMoney = (val) => '₹' + val.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});

            document.getElementById('res-needs').innerText = formatMoney(needs);
            document.getElementById('res-wants').innerText = formatMoney(wants);
            document.getElementById('res-savings').innerText = formatMoney(savings);
            
            document.getElementById('res-emergency').innerHTML = `
                <strong style="color: var(--accent-gold); font-size: 1.2rem;">${formatMoney(emergencyGoalMin)} - ${formatMoney(emergencyGoalMax)}</strong>
                <p style="font-size: 0.85rem; margin-top: 0.5rem; color: var(--text-muted);">Aim for 3 to 6 months of your 'Needs' as a baseline emergency fund.</p>
            `;

            document.getElementById('results-pane').style.display = 'block';

            // Smooth scroll to results
            document.getElementById('results-pane').scrollIntoView({ behavior: 'smooth', block: 'start' });

        });
    }
});
