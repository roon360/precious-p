// ============================================
// CONFIGURATION OBJECT - Edit this to customize
// ============================================
const CONFIG = {
    siteName: 'Precious Prince',
    whatsappNumber: '254742246363', // International format (no +)
    whatsappDisplay: '0742 246 363', // Display format
    messageTemplate: 'Hi Precious Prince, I need {level} {subject} schemes of work + lesson plans. Please share prices.',
    
    // Resources/Products
    resources: [
        {
            name: 'Schemes of Work',
            description: 'Comprehensive, updated schemes aligned with CBC and secondary curriculum',
            icon: '📋'
        },
        {
            name: 'Lesson Plans',
            description: 'Detailed, ready-to-use lesson plans for all subjects',
            icon: '📝'
        },
        {
            name: 'Lesson Notes',
            description: 'Well-structured notes to guide your teaching',
            icon: '📖'
        },
        {
            name: 'Teacher Guides',
            description: 'Complete guides to support your teaching journey',
            icon: '📚'
        },
        {
            name: 'Records of Work',
            description: 'Professional records to track your teaching progress',
            icon: '📊'
        },
        {
            name: 'Revision Past Papers',
            description: 'Past papers and revision materials for exam preparation',
            icon: '📄'
        },
        {
            name: 'Designs & Branding',
            description: 'Cover pages, branding, and print-ready designs',
            icon: '🎨'
        },
        {
            name: 'Cyber Services',
            description: 'Typing, printing support, and basic document assistance',
            icon: '💻'
        }
    ],
    
    // Levels/Grades with details
    levels: [
        {
            id: 'pp1-2',
            name: 'PP1–2',
            description: 'Pre-Primary 1 and 2 resources',
            subjects: ['Literacy', 'Numeracy', 'Environmental Activities', 'Psychomotor & Creative Activities', 'Religious Education'],
            resources: ['Schemes of Work', 'Lesson Plans', 'Lesson Notes', 'Records of Work', 'Teacher Guides']
        },
        {
            id: 'grade1-3',
            name: 'Grade 1–3',
            description: 'Lower Primary resources (CBC)',
            subjects: ['Literacy', 'Kiswahili', 'Mathematics', 'Environmental Activities', 'Hygiene & Nutrition', 'Religious Education', 'Creative Arts'],
            resources: ['Schemes of Work', 'Lesson Plans', 'Lesson Notes', 'Records of Work', 'Teacher Guides']
        },
        {
            id: 'grade4-6',
            name: 'Grade 4–6',
            description: 'Upper Primary resources (CBC)',
            subjects: ['English', 'Kiswahili', 'Mathematics', 'Science & Technology', 'Social Studies', 'Religious Education', 'Creative Arts', 'Physical & Health Education'],
            resources: ['Schemes of Work', 'Lesson Plans', 'Lesson Notes', 'Records of Work', 'Teacher Guides', 'Revision Past Papers']
        },
        {
            id: 'grade7-9',
            name: 'Grade 7–9',
            description: 'Junior Secondary resources (CBC)',
            subjects: ['English', 'Kiswahili', 'Mathematics', 'Integrated Science', 'Social Studies', 'Religious Education', 'Pre-Technical Studies', 'Business Studies', 'Agriculture', 'Home Science', 'Visual Arts', 'Performing Arts', 'Physical & Health Education'],
            resources: ['Schemes of Work', 'Lesson Plans', 'Lesson Notes', 'Records of Work', 'Teacher Guides', 'Revision Past Papers']
        },
        {
            id: 'grade10',
            name: 'Grade 10',
            description: 'Senior Secondary Form 1 resources',
            subjects: ['English', 'Kiswahili', 'Mathematics', 'Biology', 'Chemistry', 'Physics', 'Geography', 'History', 'CRE', 'IRE', 'Business Studies', 'Agriculture', 'Computer Studies'],
            resources: ['Schemes of Work', 'Lesson Plans', 'Lesson Notes', 'Records of Work', 'Teacher Guides', 'Revision Past Papers']
        },
        {
            id: 'form2-4',
            name: 'Form 2–4',
            description: 'Senior Secondary resources',
            subjects: ['English', 'Kiswahili', 'Mathematics', 'Biology', 'Chemistry', 'Physics', 'Geography', 'History', 'CRE', 'IRE', 'Business Studies', 'Agriculture', 'Computer Studies', 'Economics', 'History & Government'],
            resources: ['Schemes of Work', 'Lesson Plans', 'Lesson Notes', 'Records of Work', 'Teacher Guides', 'Revision Past Papers']
        }
    ],
    
    // Testimonials
    testimonials: [
        {
            text: 'Saved me so much time! The schemes are well-structured and updated. Highly recommend!',
            author: 'Grace Wanjiku',
            location: 'Nairobi'
        },
        {
            text: 'Fast delivery and quality materials. My lesson planning is now so much easier.',
            author: 'James Otieno',
            location: 'Kisumu'
        },
        {
            text: 'Professional documents that align perfectly with CBC. Worth every shilling!',
            author: 'Mary Muthoni',
            location: 'Nakuru'
        },
        {
            text: 'Great customer service via WhatsApp. Received my files within hours of payment.',
            author: 'Peter Kamau',
            location: 'Eldoret'
        },
        {
            text: 'The revision papers helped my students prepare better. Excellent quality!',
            author: 'Sarah Achieng',
            location: 'Mombasa'
        },
        {
            text: 'As a new teacher, these resources have been a lifesaver. Very comprehensive!',
            author: 'David Kipchoge',
            location: 'Kericho'
        }
    ],
    
    // FAQ Items
    faqs: [
        {
            question: 'What formats are the documents in?',
            answer: 'All documents are provided in both PDF and Word formats, so you can easily edit and customize them to suit your needs.'
        },
        {
            question: 'How fast is delivery?',
            answer: 'Once payment is confirmed, you\'ll receive your documents via WhatsApp within 24 hours, often much sooner. We prioritize fast delivery to get you started quickly.'
        },
        {
            question: 'Can I customize the documents?',
            answer: 'Yes! Since we provide Word formats, you can easily edit, customize, and adapt the materials to fit your specific teaching context and school requirements.'
        },
        {
            question: 'What subjects are covered?',
            answer: 'We cover all subjects for PP1-Form 4, including CBC subjects (Literacy, Numeracy, Environmental Activities, etc.) and secondary subjects (English, Mathematics, Sciences, Humanities, etc.). Contact us for specific subject availability.'
        },
        {
            question: 'Do you deliver countrywide?',
            answer: 'Yes! All delivery is digital via WhatsApp, so we can serve teachers anywhere in Kenya. No physical shipping required - you get instant access to your resources.'
        },
        {
            question: 'What payment methods do you accept?',
            answer: 'We accept M-Pesa and other mobile money transfers. Payment details will be shared when you confirm your order via WhatsApp.'
        },
        {
            question: 'Are the materials updated?',
            answer: 'Yes, all our materials are regularly updated to align with the latest curriculum changes and educational standards in Kenya.'
        },
        {
            question: 'Can I request specific resources?',
            answer: 'Absolutely! Just WhatsApp us with your specific needs - whether it\'s a particular subject, grade level, or resource type. We\'ll confirm availability and pricing.'
        }
    ]
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Generate WhatsApp URL with pre-filled message
 */
function generateWhatsAppURL(level = '', subject = '') {
    let message = CONFIG.messageTemplate
        .replace('{level}', level || '[Level]')
        .replace('{subject}', subject || '[Subject]');
    
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
}

/**
 * Copy text to clipboard
 */
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showCopySuccess();
        return true;
    } catch (err) {
        console.error('Failed to copy:', err);
        return false;
    }
}

/**
 * Show copy success feedback
 */
function showCopySuccess() {
    const existing = document.querySelector('.copy-success');
    if (existing) {
        existing.remove();
    }
    
    const feedback = document.createElement('div');
    feedback.className = 'copy-success';
    feedback.textContent = '✓ Phone number copied!';
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => feedback.remove(), 300);
    }, 2000);
}

/**
 * Smooth scroll to element
 */
function smoothScrollTo(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// ============================================
// INITIALIZE PAGE CONTENT
// ============================================

/**
 * Populate resources grid
 */
function populateResources() {
    const grid = document.getElementById('resourcesGrid');
    if (!grid) return;
    
    grid.innerHTML = CONFIG.resources.map(resource => `
        <div class="resource-card">
            <div class="resource-icon">${resource.icon}</div>
            <h3>${resource.name}</h3>
            <p>${resource.description}</p>
        </div>
    `).join('');
}

/**
 * Populate level chips
 */
function populateLevelChips() {
    const container = document.getElementById('levelChips');
    if (!container) return;
    
    container.innerHTML = CONFIG.levels.map(level => `
        <button class="level-chip" data-level-id="${level.id}">
            ${level.name}
        </button>
    `).join('');
    
    // Add click handlers
    container.querySelectorAll('.level-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const levelId = chip.dataset.levelId;
            selectLevel(levelId);
        });
    });
}

/**
 * Select and display level details
 */
function selectLevel(levelId) {
    const level = CONFIG.levels.find(l => l.id === levelId);
    if (!level) return;
    
    // Update active chip
    document.querySelectorAll('.level-chip').forEach(chip => {
        chip.classList.toggle('active', chip.dataset.levelId === levelId);
    });
    
    // Update details panel
    const detailsPanel = document.getElementById('levelDetails');
    if (!detailsPanel) return;
    
    const subjectsList = level.subjects.map(subj => `<li>${subj}</li>`).join('');
    const resourcesList = level.resources.map(res => `<li>${res}</li>`).join('');
    
    detailsPanel.innerHTML = `
        <div class="level-details-content">
            <h3>${level.name} - ${level.description}</h3>
            <div style="margin-top: 1.5rem;">
                <h4 style="margin-bottom: 0.75rem; color: var(--color-accent);">Available Subjects:</h4>
                <ul>${subjectsList}</ul>
            </div>
            <div style="margin-top: 1.5rem;">
                <h4 style="margin-bottom: 0.75rem; color: var(--color-accent);">Available Resources:</h4>
                <ul>${resourcesList}</ul>
            </div>
            <div style="margin-top: 1.5rem;">
                <a href="${generateWhatsAppURL(level.name)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer" style="margin-top: 1rem;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="display: inline-block; vertical-align: middle;">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    WhatsApp to Order ${level.name} Resources
                </a>
            </div>
        </div>
    `;
}

/**
 * Populate testimonials
 */
function populateTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    if (!grid) return;
    
    grid.innerHTML = CONFIG.testimonials.map(testimonial => `
        <div class="testimonial-card">
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">${testimonial.author}</div>
            <div class="testimonial-location">${testimonial.location}</div>
        </div>
    `).join('');
}

/**
 * Populate FAQ accordion
 */
function populateFAQ() {
    const container = document.getElementById('faqList');
    if (!container) return;
    
    container.innerHTML = CONFIG.faqs.map((faq, index) => `
        <div class="faq-item">
            <button class="faq-question" aria-expanded="false" aria-controls="faq-answer-${index}">
                <span>${faq.question}</span>
                <svg class="faq-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            </button>
            <div class="faq-answer" id="faq-answer-${index}">
                <div class="faq-answer-content">
                    ${faq.answer}
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click handlers for FAQ accordion
    container.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const faqItem = button.closest('.faq-item');
            const answer = faqItem.querySelector('.faq-answer');
            const isActive = button.classList.contains('active');
            
            // Close all other FAQs
            container.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.querySelector('.faq-question').classList.remove('active');
                    item.querySelector('.faq-answer').classList.remove('active');
                    item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });
            
            // Toggle current FAQ
            if (isActive) {
                button.classList.remove('active');
                answer.classList.remove('active');
                button.setAttribute('aria-expanded', 'false');
            } else {
                button.classList.add('active');
                answer.classList.add('active');
                button.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

/**
 * Setup WhatsApp buttons
 */
function setupWhatsAppButtons() {
    const whatsappURL = generateWhatsAppURL();
    
    // Top bar button
    const topBtn = document.getElementById('whatsappTopBtn');
    if (topBtn) topBtn.href = whatsappURL;
    
    // Hero button
    const heroBtn = document.getElementById('heroWhatsAppBtn');
    if (heroBtn) heroBtn.href = whatsappURL;
    
    // Final CTA button
    const finalBtn = document.getElementById('finalWhatsAppBtn');
    if (finalBtn) finalBtn.href = whatsappURL;
    
    // Floating button
    const floatingBtn = document.getElementById('floatingWhatsAppBtn');
    if (floatingBtn) floatingBtn.href = whatsappURL;
    
    // Footer link
    const footerLink = document.getElementById('footerWhatsAppLink');
    if (footerLink) {
        footerLink.href = whatsappURL;
        footerLink.textContent = CONFIG.whatsappDisplay;
    }
}

/**
 * Setup phone number display and copy button
 */
function setupPhoneNumber() {
    const phoneNumberEl = document.getElementById('phoneNumber');
    if (phoneNumberEl) {
        phoneNumberEl.textContent = CONFIG.whatsappDisplay;
    }
    
    const copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            copyToClipboard(CONFIG.whatsappDisplay.replace(/\s/g, ''));
        });
    }
}

/**
 * Setup smooth scroll for anchor links
 */
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const targetId = href.substring(1);
            smoothScrollTo(targetId);
        });
    });
}

/**
 * Setup sticky header behavior
 */
function setupStickyHeader() {
    const topBar = document.getElementById('topBar');
    if (!topBar) return;
    
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            topBar.style.boxShadow = '0 2px 10px var(--color-shadow)';
        } else {
            topBar.style.boxShadow = '0 4px 20px var(--color-shadow)';
        }
        
        lastScroll = currentScroll;
    });
}

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Populate all dynamic content
    populateResources();
    populateLevelChips();
    populateTestimonials();
    populateFAQ();
    
    // Setup interactive features
    setupWhatsAppButtons();
    setupPhoneNumber();
    setupSmoothScroll();
    setupStickyHeader();
    
    // Add fade-in animation on scroll (optional enhancement)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for scroll animations
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // First section should be visible immediately
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }
});



