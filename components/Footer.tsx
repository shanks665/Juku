'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Instagram, GraduationCap, Clock, MessageCircle } from 'lucide-react'
import styles from './Footer.module.css'

const navLinks = [
  { href: '#features', label: '特徴' },
  { href: '#pricing', label: '料金' },
  { href: '#flow', label: 'ご利用の流れ' },
  { href: '#faq', label: 'よくある質問' },
  { href: '#contact', label: 'お問い合わせ' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.brandColumn}>
              <a href="#" className={styles.logo}>
                <div className={styles.logoIcon}>
                  <GraduationCap size={24} strokeWidth={2.5} />
                </div>
                <div className={styles.logoText}>
                  <span className={styles.logoMain}>熊大家庭教師</span>
                  <span className={styles.logoSub}>サークル</span>
                </div>
              </a>
              <p className={styles.brandDesc}>
                熊本大学の現役学生による、安心・信頼の家庭教師サービスです。
                お子様の学力向上と、学ぶ楽しさを一緒に見つけていきます。
              </p>
              <div className={styles.socialLinks}>
                <a 
                  href="https://www.instagram.com/kumamoto.katekyoshi?igsh=MWV1YWN4NWdzYXA3Zg%3D%3D&utm_source=qr" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://lin.ee/3fVTz0w" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="LINE"
                >
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>

            <div className={styles.linksColumn}>
              <h4 className={styles.columnTitle}>メニュー</h4>
              <nav className={styles.footerNav}>
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} className={styles.footerLink}>
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className={styles.contactColumn}>
              <h4 className={styles.columnTitle}>お問い合わせ</h4>
              <div className={styles.contactInfo}>
                <a href="tel:080-7989-7183" className={styles.contactItem}>
                  <Phone size={18} />
                  <span>080-7989-7183</span>
                </a>
                <div className={styles.contactItem}>
                  <Clock size={18} />
                  <span>受付時間: 10:00〜21:00</span>
                </div>
                <div className={styles.contactItem}>
                  <MapPin size={18} />
                  <span>熊本県熊本市周辺</span>
                </div>
              </div>
              <a 
                href="https://lin.ee/3fVTz0w" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.lineButton}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                </svg>
                LINEで問い合わせ
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomSection}>
        <div className={styles.container}>
          <p className={styles.copyright}>
            © 2024 熊大家庭教師サークル. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

