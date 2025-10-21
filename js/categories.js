class CategoriesManager {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.categorySections = document.querySelectorAll('.category-section');
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.handleURLHash();
    }
    
    bindEvents() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => this.handleFilter(button));
        });
        this.initAnimations();
    }
    
    handleFilter(button) {
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');    
        const filterValue = button.getAttribute('data-filter');
    
        this.categorySections.forEach(section => {
            if (filterValue === 'all' || section.getAttribute('data-category') === filterValue) {
                section.style.display = 'block';
                section.style.animation = 'fadeInUp 0.6s ease-out';
            } else {
                section.style.display = 'none';
            }
        });
        
        if (filterValue !== 'all') {
            const categorySection = document.getElementById(filterValue);
            if (categorySection) {
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const offsetTop = categorySection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    }
    
    handleURLHash() {
        const hash = window.location.hash.substring(1);
        if (hash && this.isValidCategory(hash)) {
            const correspondingButton = Array.from(this.filterButtons).find(
                btn => btn.getAttribute('data-filter') === hash
            );
            
            if (correspondingButton) {
                setTimeout(() => {
                    correspondingButton.click();
                }, 500);
            }
        }
    }
    
    isValidCategory(category) {
        const validCategories = ['bmw', 'mercedes', 'audi', 'toyota', 'honda'];
        return validCategories.includes(category);
    }
    
    initAnimations() {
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
        
        this.categorySections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'all 0.6s ease-out';
            observer.observe(section);
        });
    }
}

// Initialize categories when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CategoriesManager();
    const carsGrids = document.querySelectorAll('.cars-grid');
    carsGrids.forEach(grid => {
        grid.classList.add('stagger-animate');
    });
});