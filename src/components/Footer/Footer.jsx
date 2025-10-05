import React from 'react'
import "./Footer.scss"

function Footer() {
  return (
    <div>
      <footer class="footer">
  <div class="container">
    
    <div class="footer__col">
      <h2 class="footer__title">Exclusive</h2>
      <p class="footer__subtitle">Subscribe</p>
      <p class="footer__text">Get 10% off your first order</p>
      <form class="footer__form">
        <input type="email" placeholder="Enter your email" />
        <button type="submit">→</button>
      </form>
    </div>

    
    <div class="footer__col">
      <h3 class="footer__title">Support</h3>
      <p class="footer__text">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh</p>
      <p class="footer__text">exclusive@gmail.com</p>
      <p class="footer__text">+88015-88888-9999</p>
    </div>

    <div class="footer__col">
      <h3 class="footer__title">Account</h3>
      <ul>
        <li><a href="#">My Account</a></li>
        <li><a href="#">Login / Register</a></li>
        <li><a href="#">Cart</a></li>
        <li><a href="#">Wishlist</a></li>
        <li><a href="#">Shop</a></li>
      </ul>
    </div>

    
    <div class="footer__col">
      <h3 class="footer__title">Quick Link</h3>
      <ul>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Terms Of Use</a></li>
        <li><a href="#">FAQ</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      <div class="footer__download">
        <h4 class="footer__subtitle">Download App</h4>
        <p class="footer__text">Save $3 with App New User Only</p>
        <div class="footer__apps">
          <img src="https://www.qr-code-generator.com/wp-content/themes/qr/new_structure/assets/media/images/qrcode-placeholder.png" alt="QR" class="qr" />
          <div class="footer__badges">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" />
            <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" />
          </div>
        </div>
      </div>
    </div>
  </div>

  

  <div class="footer__bottom">
    <p>© Copyright Rimel 2022. All rights reserved</p>
    <div class="footer__socials">
      <a href="#"><i class="fa fa-facebook"></i></a>
      <a href="#"><i class="fa fa-twitter"></i></a>
      <a href="#"><i class="fa fa-instagram"></i></a>
      <a href="#"><i class="fa fa-linkedin"></i></a>
    </div>
  </div>




</footer>
    </div>




    
  )
}

export default Footer
