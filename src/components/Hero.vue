<template>
  <section class="hero" id="home">
    <div class="hero-background"></div>
    <div class="container">
      <div class="hero-content">
        <div class="hero-left">
          <h2 class="hero-subtitle animate-fade-in-delay">Make payment touch away</h2>
          <p class="hero-description animate-fade-in-delay-2">
            No matter where you are in the world, no matter what currency you need, we make it easy to pay and manage your finances.
          </p>
          
          <!-- Desktop Download Buttons -->
          <div class="download-buttons desktop-download animate-fade-in-delay-3">
            <button class="download-btn ios-btn" @click="downloadIOS">
              <img src="@/assets/ios-icon02.png" class="btn-icon" alt="iOS" />
              <div class="btn-text">
                <div class="btn-label">Download on the</div>
                <div class="btn-title">App Store</div>
              </div>
            </button>
            <button class="download-btn android-btn" @click="downloadAndroid">
              <img src="@/assets/down.png" class="btn-icon" alt="Android" />
              <span class="btn-title">Download APK</span>
            </button>
          </div>

          <!-- Mobile Download Buttons -->
          <div class="download-buttons mobile-download">
            <button class="download-btn ios-btn" @click="downloadIOS">
              <img src="@/assets/ios-icon02.png" class="btn-icon" alt="iOS" />
              <div class="btn-text">
                <div class="btn-label">Download on the</div>
                <div class="btn-title">App Store</div>
              </div>
            </button>
            <button class="download-btn android-btn" @click="downloadAndroid">
              <img src="@/assets/down.png" class="btn-icon" alt="Android" />
              <span class="btn-title">Download APK</span>
            </button>
          </div>
        </div>
        
        <div class="hero-right animate-fade-in-delay">
          <img src="@/assets/img2@3x-en.png" alt="App" class="hero-phone-img" />
        </div>
      </div>

      <!-- Partners Section -->
      <div class="partners-section animate-fade-in-delay-4">
        <div class="partners-title">Trusted Payment Partners</div>
        <div class="partners-logos">
          <img src="@/assets/icons.jpg" alt="Payment Partners" class="partners-img desktop-partners" />
          <img src="@/assets/pnone-icons.jpg" alt="Payment Partners" class="partners-img mobile-partners" />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Hero',
  methods: {
    downloadIOS() {
      window.location.href = 'https://www.pgyer.com/vtronceshi'
    },
    downloadAndroid() {
      window.location.href = 'https://file.vcard-usa.com/app/vtron.apk'
    }
  }
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 120px 0 80px;
  overflow: hidden;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 20% 50%, rgba(76, 175, 80, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(33, 150, 243, 0.1) 0%, transparent 50%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 10;
}

.hero-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4rem;
  margin-bottom: 6rem;
}

.hero-left {
  flex: 1;
  color: #ffffff;
}

.hero-subtitle {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 2rem;
  color: #ffffff;
}

.hero-description {
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 3rem;
  color: rgba(255, 255, 255, 0.85);
  max-width: 550px;
}

.hero-right {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero-phone-img {
  max-width: 100%;
  height: auto;
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3));
}

.download-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.mobile-download {
  display: none;
}

.download-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 24px;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  color: #ffffff;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.download-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

.btn-icon {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.btn-text {
  text-align: left;
}

.btn-label {
  font-size: 0.75rem;
  opacity: 0.9;
  line-height: 1;
  margin-bottom: 2px;
}

.btn-title {
  font-size: 1.1rem;
  font-weight: 600;
  line-height: 1;
}

.android-btn {
  gap: 8px;
}

.android-btn .btn-icon {
  width: 24px;
  height: 24px;
}

.partners-section {
  text-align: center;
  padding-top: 3rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.partners-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2rem;
}

.partners-logos {
  display: flex;
  justify-content: center;
}

.partners-img {
  max-width: 100%;
  height: auto;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.partners-img:hover {
  opacity: 1;
}

.mobile-partners {
  display: none;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.8s ease-out;
}

.animate-fade-in-delay {
  animation: fadeIn 0.8s ease-out 0.2s backwards;
}

.animate-fade-in-delay-2 {
  animation: fadeIn 0.8s ease-out 0.4s backwards;
}

.animate-fade-in-delay-3 {
  animation: fadeIn 0.8s ease-out 0.6s backwards;
}

.animate-fade-in-delay-4 {
  animation: fadeIn 0.8s ease-out 0.8s backwards;
}

@media (max-width: 1024px) {
  .hero-content {
    flex-direction: column;
    text-align: center;
    gap: 3rem;
  }
  
  .hero-left {
    order: 2;
  }
  
  .hero-right {
    order: 1;
  }
  
  .hero-subtitle {
    font-size: 2.5rem;
  }
  
  .hero-description {
    max-width: 100%;
    margin-left: auto;
    margin-right: auto;
  }
  
  .download-buttons {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 100px 0 60px;
  }
  
  .hero-subtitle {
    font-size: 2rem;
  }
  
  .hero-description {
    font-size: 1rem;
  }
  
  .desktop-download {
    display: none;
  }
  
  .mobile-download {
    display: flex;
    flex-direction: column;
  }
  
  .download-btn {
    width: 100%;
    justify-content: center;
  }
  
  .desktop-partners {
    display: none;
  }
  
  .mobile-partners {
    display: block;
  }
  
  .partners-title {
    font-size: 1rem;
  }
}
</style>
