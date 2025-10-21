// Car Details - Interactividad Elegante
class CarDetailsViewer {
    constructor() {
        this.currentView = 'tour-360';
        this.currentImageIndex = 0;
        this.images = [
            '3D_IMG/01_BMW.webp',
            '3D_IMG/02_BMW.webp',
            '3D_IMG/03_BMW.webp',
            '3D_IMG/04_BMW.webp',
            '3D_IMG/05_BMW.webp',
            '3D_IMG/06_BMW.webp'
            
        ];
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.initializeVideo();
        this.initializeGallery();
        this.initializeHotspots();
        console.log('Car Details Viewer initialized');
    }
    
    bindEvents() {
        
        document.querySelectorAll('.view-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchView(e.currentTarget.getAttribute('data-view'));
            });
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.previousImage();
            if (e.key === 'ArrowRight') this.nextImage();
            if (e.key === 'Escape') this.exitFullscreen();
        });
    }
    
    switchView(view) {
        document.querySelectorAll('.view-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        document.querySelectorAll('.visualization-content').forEach(content => {
            content.classList.remove('active');
        });
        
        document.getElementById(`${view}-view`).classList.add('active');
        
        this.currentView = view;
        
        if (view === 'tour-360') {
            this.setupVideo360();
        }
    }
    
    initializeVideo() {
        this.video = document.getElementById('main360Video');
        if (this.video) {
            this.setupVideo360();
        }
    }
    
    setupVideo360() {
        if (!this.video) return;
        
        this.setupDragRotation(this.video);
        
        if (this.currentView === 'tour-360') {
            this.video.play().catch(e => {
                console.log('Autoplay bloqueado:', e);
            });
        }
    }
    
    setupDragRotation(video) {
        let isDragging = false;
        let startX, currentTime;
        
        const handleDrag = (clientX) => {
            if (!isDragging) return;
            
            const deltaX = clientX - startX;
            const duration = video.duration;
            const newTime = (currentTime + (deltaX / 1000)) % duration;
            
            video.currentTime = Math.max(0, Math.min(newTime, duration));
        };
        
        video.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
            currentTime = video.currentTime;
            video.style.cursor = 'grabbing';
        });
        
        document.addEventListener('mousemove', (e) => {
            handleDrag(e.clientX);
        });
        
        document.addEventListener('mouseup', () => {
            isDragging = false;
            video.style.cursor = 'grab';
        });
        
        video.addEventListener('touchstart', (e) => {
            isDragging = true;
            startX = e.touches[0].clientX;
            currentTime = video.currentTime;
            e.preventDefault();
        });
        
        document.addEventListener('touchmove', (e) => {
            handleDrag(e.touches[0].clientX);
            e.preventDefault();
        });
        
        document.addEventListener('touchend', () => {
            isDragging = false;
        });
    }
    
    initializeGallery() {
        this.updateGalleryCounter();
        this.generateThumbnails();
    }
    
    generateThumbnails() {
        const thumbnailStrip = document.querySelector('.thumbnail-strip');
        if (!thumbnailStrip) return;
        
        thumbnailStrip.innerHTML = '';
        
        this.images.forEach((image, index) => {
            const thumbnail = document.createElement('div');
            thumbnail.className = `thumbnail-item ${index === 0 ? 'active' : ''}`;
            thumbnail.innerHTML = `<img src="${image}" alt="Vista ${index + 1}">`;
            thumbnail.addEventListener('click', () => this.showImage(index));
            thumbnailStrip.appendChild(thumbnail);
        });
    }
    
    showImage(index) {
        this.currentImageIndex = index;
        const mainImage = document.getElementById('mainGalleryImage');
        if (mainImage) {
            mainImage.src = this.images[index];
            mainImage.alt = `Vista ${index + 1}`;
        }
        
        document.querySelectorAll('.thumbnail-item').forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
        
        this.updateGalleryCounter();
    }
    
    nextImage() {
        this.currentImageIndex = (this.currentImageIndex + 1) % this.images.length;
        this.showImage(this.currentImageIndex);
    }
    
    previousImage() {
        this.currentImageIndex = (this.currentImageIndex - 1 + this.images.length) % this.images.length;
        this.showImage(this.currentImageIndex);
    }
    
    updateGalleryCounter() {
        const currentEl = document.getElementById('currentImage');
        const totalEl = document.getElementById('totalImages');
        
        if (currentEl) currentEl.textContent = this.currentImageIndex + 1;
        if (totalEl) totalEl.textContent = this.images.length;
    }
    
    initializeHotspots() {
        document.querySelectorAll('.feature-hotspot').forEach(hotspot => {
            hotspot.addEventListener('click', (e) => {
                const feature = e.currentTarget.getAttribute('data-feature');
                this.showFeatureDetails(feature);
            });
        });
    }
    
    showFeatureDetails(feature) {
        const descriptionEl = document.getElementById('featureDescription');
        if (!descriptionEl) return;
        
        const features = {
            dashboard: {
                title: 'Panel Digital iDrive 7',
                description: 'El sistema de infoentretenimiento más avanzado de BMW con pantalla curva de 12.3". Control táctil, por gestos y comando iDrive integrado para una experiencia de conducción intuitiva.',
                specs: ['Pantalla curva 12.3"', 'Navegación profesional', 'Control por gestos', 'Apple CarPlay/Android Auto']
            },
            seats: {
                title: 'Asientos Deportivos M',
                description: 'Asientos deportivos con ajuste eléctrico en 14 direcciones, función de memoria y calefacción activa. Fabricados en cuero Merino de la más alta calidad.',
                specs: ['Ajuste eléctrico 14 vías', 'Función memoria', 'Calefacción activa', 'Cuero Merino']
            },
            sunroof: {
                title: 'Techo Panorámico Glass Roof',
                description: 'Techo corredizo panorámico de cristal laminado que proporciona una iluminación natural excepcional y reduce el ruido exterior.',
                specs: ['Cristal laminado acústico', 'Control eléctrico', 'Cortinilla solar', 'Apertura total']
            }
        };
        
        const featureData = features[feature];
        if (featureData) {
            descriptionEl.innerHTML = `
                <h4>${featureData.title}</h4>
                <p>${featureData.description}</p>
                <div class="feature-specs">
                    ${featureData.specs.map(spec => `
                        <div class="spec-tag">
                            <i class="fas fa-check"></i>
                            <span>${spec}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    }
}

// Funciones Globales
function toggleVideoPlayback() {
    const video = document.getElementById('main360Video');
    const playIcon = document.getElementById('playPauseIcon');
    const playText = document.getElementById('playPauseText');
    
    if (video.paused) {
        video.play();
        video.classList.add('playing');
        playIcon.className = 'fas fa-pause';
        playText.textContent = 'Pausar';
    } else {
        video.pause();
        playIcon.className = 'fas fa-play';
        playText.textContent = 'Reproducir';
    }
}

function toggleVideoMute() {
    const video = document.getElementById('main360Video');
    const muteIcon = document.getElementById('muteIcon');
    
    video.muted = !video.muted;
    muteIcon.className = video.muted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
}

function enterFullscreen() {
    const video = document.getElementById('main360Video');
    
    if (video.requestFullscreen) {
        video.requestFullscreen();
    } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
    } else if (video.msRequestFullscreen) {
        video.msRequestFullscreen();
    }
}

function exitFullscreen() {
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
    }
}

function previousImage() {
    window.carViewer.previousImage();
}

function nextImage() {
    window.carViewer.nextImage();
}

function solicitarCotizacion() {
    alert('Redirigiendo al formulario de cotización personalizada...');
}

function agendarPrueba() {
    alert('Redirigiendo al calendario de pruebas de manejo...');
    // window.location.href = 'prueba-manejo.html?vehicle=bmw-serie3';
}

function contactarEspecialista() {
    window.open('https://wa.me/1234567890?text=Hola, me interesa el BMW Serie 3 2024 y quisiera más información', '_blank');
}

document.addEventListener('DOMContentLoaded', () => {
    window.carViewer = new CarDetailsViewer();
});