<template>
  <section class="features" id="features">
    <div class="container">
      <!-- Steps Header -->
      <div class="steps-header">
        <div class="step-box">
          <div class="step-number step-01">01</div>
          <div class="step-title">Register</div>
          <div class="step-description">Create your account in minutes</div>
        </div>
        <div class="step-box">
          <div class="step-number step-02">02</div>
          <div class="step-title">Verify</div>
          <div class="step-description">Complete quick identity verification</div>
        </div>
        <div class="step-box">
          <div class="step-number step-03">03</div>
          <div class="step-title">Start Using</div>
          <div class="step-description">Begin making payments worldwide</div>
        </div>
      </div>

      <!-- Feature Details -->
      <div class="features-content">
        <!-- Feature 1 -->
        <div class="feature-item">
          <div class="feature-text">
            <h3 class="feature-title">Quick Registration<br />Easy Start</h3>
            <p class="feature-description">
              Sign up in just a few steps and start using Vtron immediately. No complicated processes, no long waiting times.
            </p>
          </div>
          <div class="feature-image">
            <img src="@/assets/01@3x-en.png" alt="Quick Registration" />
          </div>
        </div>

        <!-- Feature 2 -->
        <div class="feature-item reverse">
          <div class="feature-image">
            <img src="@/assets/02@3x-en.png" alt="Secure Payments" />
          </div>
          <div class="feature-text">
            <h3 class="feature-title">Secure & Reliable</h3>
            <p class="feature-description">
              Your security is our priority. With advanced encryption and fraud protection, your transactions are always safe.
            </p>
          </div>
        </div>

        <!-- Feature 3 -->
        <div class="feature-item">
          <div class="feature-text">
            <h3 class="feature-title">Global Payments</h3>
            <p class="feature-description">
              Pay anywhere in the world with multiple currency support. Make international transactions as easy as local ones.
            </p>
          </div>
          <div class="feature-image">
            <img src="@/assets/03@3x-en.png" alt="Global Payments" />
          </div>
        </div>

        <!-- Feature 4 -->
        <div class="feature-item reverse">
          <div class="feature-image">
            <img src="@/assets/04@3x-en.png" alt="Real-time Tracking" />
          </div>
          <div class="feature-text">
            <h3 class="feature-title">Real-time Tracking</h3>
            <p class="feature-description">
              Monitor all your transactions in real-time. Get instant notifications and keep track of your spending with detailed analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Features'
}
</script>

<style scoped>
.features {
  padding: 6rem 0;
  background: #ffffff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Steps Header */
.steps-header {
  display: flex;
  justify-content: center;
  gap: 4rem;
  margin-bottom: 6rem;
  flex-wrap: wrap;
}

.step-box {
  text-align: center;
  max-width: 250px;
}

.step-number {
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: 800;
  color: #ffffff;
  transition: transform 0.3s ease;
}

.step-box:hover .step-number {
  transform: scale(1.1);
}

.step-01 {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.step-02 {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.step-03 {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.step-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.step-description {
  font-size: 1rem;
  color: #7f8c8d;
  line-height: 1.6;
}

/* Feature Details */
.features-content {
  display: flex;
  flex-direction: column;
  gap: 6rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 4rem;
}

.feature-item.reverse {
  flex-direction: row-reverse;
}

.feature-text {
  flex: 1;
}

.feature-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  line-height: 1.3;
}

.feature-description {
  font-size: 1.1rem;
  color: #7f8c8d;
  line-height: 1.8;
}

.feature-image {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.feature-image img {
  max-width: 100%;
  height: auto;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.feature-image img:hover {
  transform: scale(1.05);
}

@media (max-width: 1024px) {
  .feature-item,
  .feature-item.reverse {
    flex-direction: column;
    text-align: center;
    gap: 2rem;
  }
  
  .feature-title {
    font-size: 2rem;
  }
  
  .feature-description {
    font-size: 1rem;
  }
}

@media (max-width: 768px) {
  .features {
    padding: 4rem 0;
  }
  
  .steps-header {
    gap: 3rem;
    margin-bottom: 4rem;
  }
  
  .step-number {
    width: 60px;
    height: 60px;
    font-size: 1.5rem;
  }
  
  .step-title {
    font-size: 1.2rem;
  }
  
  .step-description {
    font-size: 0.9rem;
  }
  
  .features-content {
    gap: 4rem;
  }
  
  .feature-title {
    font-size: 1.75rem;
  }
}
</style>
