<template>
  <section class="how-it-works" id="how-it-works">
    <div class="container">
      <h2 class="section-title">Why Choose Us</h2>
      <p class="section-subtitle">Experience the future of digital payments</p>
      
      <div class="features-grid">
        <!-- Feature 1 -->
        <div class="feature-card">
          <div class="feature-icon">
            <img src="@/assets/w@2x.png" alt="Web3 Integration" />
          </div>
          <h3 class="feature-card-title">Web3 Integration</h3>
          <p class="feature-card-description">
            Seamlessly integrate with Web3 wallets and decentralized applications. Experience the next generation of financial technology.
          </p>
        </div>

        <!-- Feature 2 -->
        <div class="feature-card">
          <div class="feature-icon">
            <img src="@/assets/w2@2x.png" alt="Multi-Currency Support" />
          </div>
          <h3 class="feature-card-title">Multi-Currency Support</h3>
          <p class="feature-card-description">
            Support for over 150+ currencies worldwide. Convert and pay in your preferred currency with competitive exchange rates.
          </p>
        </div>

        <!-- Feature 3 -->
        <div class="feature-card">
          <div class="feature-icon">
            <img src="@/assets/w3@2x.png" alt="Instant Transactions" />
          </div>
          <h3 class="feature-card-title">Instant Transactions</h3>
          <p class="feature-card-description">
            Lightning-fast transaction processing. Send and receive payments instantly with our advanced payment infrastructure.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HowItWorks'
}
</script>

<style scoped>
.how-it-works {
  padding: 6rem 0;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.section-title {
  font-size: 3rem;
  font-weight: 800;
  text-align: center;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.section-subtitle {
  font-size: 1.25rem;
  text-align: center;
  color: #7f8c8d;
  margin-bottom: 4rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
}

.feature-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 3rem 2rem;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.feature-card:hover::before {
  transform: scaleX(1);
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(135deg, #f5f7fa 0%, #e3e9f1 100%);
  transition: transform 0.3s ease;
}

.feature-card:hover .feature-icon {
  transform: scale(1.1) rotate(5deg);
}

.feature-icon img {
  width: 60px;
  height: 60px;
  object-fit: contain;
}

.feature-card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.feature-card-description {
  font-size: 1rem;
  color: #7f8c8d;
  line-height: 1.8;
}

@media (max-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  
  .feature-card:last-child {
    grid-column: 1 / -1;
    max-width: 500px;
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .how-it-works {
    padding: 4rem 0;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .section-subtitle {
    font-size: 1rem;
    margin-bottom: 3rem;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .feature-card:last-child {
    grid-column: auto;
    max-width: 100%;
  }
  
  .feature-card {
    padding: 2rem 1.5rem;
  }
  
  .feature-icon {
    width: 80px;
    height: 80px;
    margin-bottom: 1.5rem;
  }
  
  .feature-icon img {
    width: 50px;
    height: 50px;
  }
  
  .feature-card-title {
    font-size: 1.25rem;
  }
  
  .feature-card-description {
    font-size: 0.95rem;
  }
}
</style>
