<template>
  <section class="cta" id="cta">
    <div class="cta-background">
      <img src="@/assets/05Bg-en.png" alt="Download Background" class="bg-image" />
    </div>
    <div class="container">
      <div class="cta-content">
        <h2 class="cta-title">Download Now</h2>
        <p class="cta-description">
          Start your digital payment journey now. Available on iOS and Android.
        </p>
        
        <div class="download-section">
          <!-- iOS Download with QR Code -->
          <div class="download-option">
            <button class="download-btn ios-btn" @click="downloadIOS">
              <img src="@/assets/ios-icon02.png" class="btn-icon" alt="iOS" />
              <div class="btn-text">
                <div class="btn-label">Download on the</div>
                <div class="btn-title">App Store</div>
              </div>
            </button>
            <div class="qr-code">
              <img src="@/assets/code-ios.png" alt="iOS QR Code" />
              <p class="qr-label">Scan for iOS</p>
            </div>
          </div>
          
          <!-- Android Download with QR Code -->
          <div class="download-option">
            <button class="download-btn android-btn" @click="downloadAndroid">
              <img src="@/assets/down.png" class="btn-icon" alt="Android" />
              <span class="btn-title">Download APK</span>
            </button>
            <div class="qr-code">
              <img src="@/assets/apk.png" alt="Android QR Code" />
              <p class="qr-label">Scan for Android</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'CTA',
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
.cta {
  position: relative;
  padding: 8rem 0;
  overflow: hidden;
}

.cta-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
}

.bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 10;
}

.cta-content {
  text-align: center;
  color: #ffffff;
}

.cta-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.cta-description {
  font-size: 1.25rem;
  margin-bottom: 4rem;
  opacity: 0.95;
  text-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.download-section {
  display: flex;
  justify-content: center;
  gap: 4rem;
  flex-wrap: wrap;
}

.download-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.download-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 32px;
  background: rgba(255, 255, 255, 0.95);
  border: none;
  border-radius: 12px;
  color: #2c3e50;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.download-btn:hover {
  background: #ffffff;
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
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
  opacity: 0.8;
  line-height: 1;
  margin-bottom: 2px;
}

.btn-title {
  font-size: 1.1rem;
  font-weight: 600;
  line-height: 1;
}

.android-btn {
  gap: 10px;
}

.android-btn .btn-icon {
  width: 24px;
  height: 24px;
}

.qr-code {
  background: #ffffff;
  padding: 1rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;
}

.qr-code:hover {
  transform: scale(1.05);
}

.qr-code img {
  width: 150px;
  height: 150px;
  display: block;
}

.qr-label {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: #2c3e50;
  font-weight: 600;
  text-align: center;
}

@media (max-width: 1024px) {
  .cta {
    padding: 6rem 0;
  }
  
  .cta-title {
    font-size: 2.5rem;
  }
  
  .download-section {
    gap: 3rem;
  }
}

@media (max-width: 768px) {
  .cta {
    padding: 4rem 0;
  }
  
  .cta-title {
    font-size: 2rem;
  }
  
  .cta-description {
    font-size: 1rem;
    margin-bottom: 3rem;
  }
  
  .download-section {
    flex-direction: column;
    gap: 2rem;
  }
  
  .download-btn {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
  
  .qr-code img {
    width: 120px;
    height: 120px;
  }
}
</style>
