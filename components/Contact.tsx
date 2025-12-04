'use client'

import { motion } from 'framer-motion'
import { Phone, Clock, MapPin, Instagram, ArrowUpRight } from 'lucide-react'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.backgroundPattern} />
      
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.label}>お問い合わせ</span>
          <h2 className={styles.title}>
            お気軽に<span className={styles.highlight}>ご相談</span>ください
          </h2>
          <p className={styles.subtitle}>
            ご質問やご相談は、LINEまたはお電話で承っております。<br />
            無料カウンセリングのお申し込みもこちらから。
          </p>
        </motion.div>

        <div className={styles.contentGrid}>
          <motion.div 
            className={styles.mainContact}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className={styles.lineCard}>
              <div className={styles.lineHeader}>
                <div className={styles.lineIcon}>
                  <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
                    <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                  </svg>
                </div>
                <div className={styles.lineText}>
                  <h3>LINEでお問い合わせ</h3>
                  <p>24時間受付中・お気軽にどうぞ</p>
                </div>
              </div>
              <p className={styles.lineDescription}>
                友だち追加後、メッセージをお送りください。<br />
                通常24時間以内にご返信いたします。
              </p>
              <a 
                href="https://lin.ee/3fVTz0w" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.lineButton}
              >
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                </svg>
                友だち追加して相談する
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            className={styles.sideContact}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.infoCard}>
              <h4>お電話でのお問い合わせ</h4>
              <a href="tel:080-7989-7183" className={styles.phoneNumber}>
                <Phone size={20} />
                080-7989-7183
              </a>
              <div className={styles.infoItem}>
                <Clock size={16} />
                <span>受付時間: 10:00〜21:00</span>
              </div>
              <div className={styles.infoItem}>
                <MapPin size={16} />
                <span>対象エリア: 熊本県内全域</span>
              </div>
            </div>

            <div className={styles.socialCard}>
              <h4>SNSでもチェック</h4>
              <a 
                href="https://www.instagram.com/kumamoto.katekyoshi?igsh=MWV1YWN4NWdzYXA3Zg%3D%3D&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.instagramLink}
              >
                <Instagram size={24} />
                <div className={styles.instagramText}>
                  <span className={styles.instagramHandle}>@kumamoto.katekyoshi</span>
                  <span className={styles.instagramLabel}>Instagram</span>
                </div>
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

