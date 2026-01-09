<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-logo-section">
          <img src="@/assets/logo.svg" alt="CryptoPag Logo" class="footer-logo" />
        </div>
        <div class="footer-copyright">
          <p>©2025 Vircard Limited. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #2c3e50 0%, #1a252f 100%);
  color: #ffffff;
  padding: 3rem 0 2rem;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.footer-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.footer-logo-section {
  display: flex;
  justify-content: center;
}

.footer-logo {
  height: 50px;
  width: auto;
}

.footer-copyright {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  width: 100%;
}

.footer-copyright p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  margin: 0;
}

@media (max-width: 768px) {
  .footer {
    padding: 2rem 0 1.5rem;
  }
  
  .footer-logo {
    height: 40px;
  }
  
  .footer-copyright {
    padding-top: 1.5rem;
  }
  
  .footer-copyright p {
    font-size: 0.85rem;
  }
}
</style>
