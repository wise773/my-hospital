 // Mobile toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('menuOverlay');
    hamburger?.addEventListener('click',()=>{ hamburger.classList.toggle('active'); navLinks.classList.toggle('active'); overlay.classList.toggle('active'); document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : ''; });
    overlay?.addEventListener('click',()=>{ hamburger.classList.remove('active'); navLinks.classList.remove('active'); overlay.classList.remove('active'); document.body.style.overflow = ''; });
    document.querySelectorAll('.nav-links a').forEach(link=>{ link.addEventListener('click',()=>{ hamburger?.classList.remove('active'); navLinks?.classList.remove('active'); overlay?.classList.remove('active'); document.body.style.overflow = ''; });});

    // Navbar scroll + active highlight
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll',()=>{ navbar?.classList.toggle('scrolled', window.scrollY > 50); updateActiveSection(); });
    function updateActiveSection(){
        const sections = ['home','services','about','signup'];
        let current = 'home';
        sections.forEach(id=>{ const el = document.getElementById(id); if(el){ const rect = el.getBoundingClientRect(); if(rect.top <= 150 && rect.bottom >= 100) current = id; } });
        document.querySelectorAll('.nav-links a[data-section]').forEach(link=>{ link.classList.remove('active'); if(link.getAttribute('data-section') === current) link.classList.add('active'); });
    }
    updateActiveSection();

    // COUNT-UP animation
    function startCounters(){
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const targetRaw = counter.getAttribute('data-target');
            if(!targetRaw) return;
            let targetNum = parseFloat(targetRaw);
            let isSpecial = counter.innerText.includes('ZMW');
            let suffix = '';
            if(counter.parentElement?.querySelector('.stat-label')?.innerText.includes('Patient Records')) suffix = 'K+';
            if(counter.parentElement?.querySelector('.stat-label')?.innerText.includes('Uptime')) suffix = '%';
            if(isSpecial) { counter.innerText = 'ZMW 0'; return; }
            let current = 0;
            let step = targetNum / 45;
            let interval = setInterval(()=>{
                current += step;
                if(current >= targetNum){
                    if(suffix === 'K+') counter.innerText = Math.floor(targetNum)+suffix;
                    else if(suffix === '%') counter.innerText = targetNum.toFixed(1)+suffix;
                    else counter.innerText = Math.floor(targetNum);
                    clearInterval(interval);
                } else {
                    if(suffix === 'K+') counter.innerText = Math.floor(current)+suffix;
                    else if(suffix === '%') counter.innerText = current.toFixed(1)+suffix;
                    else counter.innerText = Math.floor(current);
                }
            }, 20);
        });
    }
    const observerStats = new IntersectionObserver((entries)=>{ if(entries[0].isIntersecting){ startCounters(); observerStats.disconnect(); } },{ threshold:0.4 });
    const statsWrap = document.getElementById('statsSection');
    if(statsWrap) observerStats.observe(statsWrap);

    // SIGNUP HANDLER + DEMO DASHBOARD
    const signupForm = document.getElementById('signupForm');
    const successDiv = document.getElementById('signupSuccessMsg');
    const dashboardContainer = document.getElementById('demoDashboardContainer');
    const dashboardHospitalSpan = document.getElementById('dashboardHospitalName');
    const patientCountSpan = document.getElementById('patientCount');
    const apptCountSpan = document.getElementById('apptCount');
    const recentListDiv = document.getElementById('recentPatientsList');

    function updateDashboardWithHospital(hospitalName, contactPerson){
        dashboardHospitalSpan.innerHTML = `<i class="fas fa-building"></i> ${hospitalName} — managed by ${contactPerson}`;
        // dynamic demo data just for illustration
        const randomPatients = Math.floor(Math.random() * (180 - 90 + 1) + 90);
        const randomAppts = Math.floor(Math.random() * (28 - 10 + 1) + 10);
        patientCountSpan.innerText = randomPatients;
        apptCountSpan.innerText = randomAppts;
        const demoPatients = [
            `Chanda Mwansa - 🩺 Dr. Banda - 09:30`,
            `Mulenga Tembo - 🩺 Dr. Zulu - 10:45`,
            `Natasha Mwila - 🩺 Dr. Kasonde - 11:20`,
            `Bwalya Sinyinza - 🩺 Dr. Chisenga - 13:15`
        ];
        recentListDiv.innerHTML = demoPatients.map(p => `<div class="patient-row">${p.replace(/-/g,'<span>').split('<span>').join('</span><span>') || p}<span></span></div>`).join('');
    }

    window.handleSignup = function(e){
        e.preventDefault();
        const hospital = document.getElementById('hospitalName').value.trim();
        const contact = document.getElementById('contactPerson').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const pwd = document.getElementById('password').value;
        if(!hospital || !contact || !email.includes('@') || phone.length < 8 || pwd.length < 8){
            alert('Please fill all fields correctly. Password must be 8+ characters.');
            return;
        }
        // store demo registration
        localStorage.setItem('medicore_demo_hospital', JSON.stringify({hospital, contact, email, phone, province:document.getElementById('province').value}));
        successDiv.style.display = 'block';
        successDiv.innerHTML = `<i class="fas fa-check-circle"></i> Registration successful, ${hospital}! Welcome to MediCore ZM. 🚀<br> Your demo dashboard is now active.`;
        document.getElementById('signupForm').style.display = 'none';
        
        // show dashboard with dynamic content
        dashboardContainer.style.display = 'block';
        updateDashboardWithHospital(hospital, contact);
        // smooth scroll to dashboard
        setTimeout(()=>{ dashboardContainer.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300);
    };
    signupForm?.addEventListener('submit', handleSignup);

    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e){
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const targetElem = document.querySelector(targetId);
            if(targetElem){
                e.preventDefault();
                const offset = 70;
                const pos = targetElem.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: pos, behavior: 'smooth' });
            }
        });
    });

    // Restore previously registered dashboard if localStorage has demo (optional)
    window.addEventListener('load', ()=>{
        const saved = localStorage.getItem('medicore_demo_hospital');
        if(saved && document.getElementById('signupForm').style.display !== 'none'){
            try{
                const data = JSON.parse(saved);
                if(data.hospital){
                    dashboardContainer.style.display = 'block';
                    updateDashboardWithHospital(data.hospital, data.contact);
                    successDiv.style.display = 'block';
                    successDiv.innerHTML = `<i class="fas fa-history"></i> Welcome back, ${data.hospital}! Your dashboard is ready.`;
                    document.getElementById('signupForm').style.display = 'none';
                }
            }catch(e){}
        }
    });
    // Additional animation observer for animate-in
    const animObs = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.style.animationPlayState = 'running'; animObs.unobserve(e.target); } }); },{ threshold:0.1 });
    document.querySelectorAll('.animate-in').forEach(el=>{ el.style.animationPlayState = 'paused'; animObs.observe(el); });
