'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, CheckCircle2, Sparkles, Star, Users, BookOpen, Shield } from 'lucide-react'
import styles from './Hero.module.css'

const trustPoints = [
  { icon: Users, text: '現役熊大生が指導' },
  { icon: Shield, text: '安心・信頼のサポート' },
  { icon: BookOpen, text: '効率的な学習法' },
]

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background Elements */}
      <div className={styles.backgroundPattern} />
      <div className={styles.gradientOverlay} />
      
      {/* Floating Elements */}
      <motion.div 
        className={`${styles.floatingElement} ${styles.float1}`}
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className={`${styles.floatingElement} ${styles.float2}`}
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div 
            className={styles.badge}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles size={16} />
            <span>熊本大学生による家庭教師サービス</span>
          </motion.div>

          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className={styles.highlight}>現役熊大生</span>による<br />
            <span className={styles.highlight2}>安心・信頼</span>の家庭教師
          </motion.h1>

          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            お子様の可能性を最大限に引き出す、<br className={styles.mobileBreak} />
            熊本大学の学生による個別指導。<br />
            年齢が近いからこその親しみやすさと、<br className={styles.mobileBreak} />
            効率的な学習メソッドで成績アップをサポートします。
          </motion.p>

          <motion.div 
            className={styles.trustPoints}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {trustPoints.map((point, index) => (
              <div key={index} className={styles.trustPoint}>
                <point.icon size={18} />
                <span>{point.text}</span>
              </div>
            ))}
          </motion.div>

          <motion.div 
            className={styles.ctas}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a href="https://lin.ee/3fVTz0w" target="_blank" rel="noopener noreferrer" className={styles.ctaPrimary}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
              </svg>
              LINEで無料相談
              <ArrowRight size={18} />
            </a>
            <a href="#pricing" className={styles.ctaSecondary}>
              料金を見る
            </a>
          </motion.div>

          <motion.div 
            className={styles.stats}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className={styles.stat}>
              <div className={styles.statNumber}>3,000<span>円〜</span></div>
              <div className={styles.statLabel}>60分あたり</div>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <div className={styles.statNumber}>小〜高校生</div>
              <div className={styles.statLabel}>幅広く対応</div>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <div className={styles.statNumber}>入会金</div>
              <div className={styles.statLabel}>10,000円のみ</div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className={styles.visualSide}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className={styles.mainVisual}>
            <div className={styles.imageWrapper}>
              <Image
                src="/hero-image.png"
                alt="家庭教師と生徒の勉強風景"
                fill
                style={{ objectFit: 'cover' }}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className={styles.imageOverlay} />
          </div>
          
          <motion.div 
            className={styles.floatingCard}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className={styles.floatingCardIcon}>
              <Star size={20} fill="currentColor" />
            </div>
            <div className={styles.floatingCardText}>
              <strong>格安料金</strong>
              <span>他社より圧倒的にお得</span>
            </div>
          </motion.div>

          <motion.div 
            className={styles.floatingCard2}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className={styles.floatingCardIcon2}>
              <Users size={18} />
            </div>
            <div className={styles.floatingCardText}>
              <strong>年齢が近い</strong>
              <span>親しみやすい授業</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className={styles.scrollIndicator}>
        <motion.div 
          className={styles.scrollMouse}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className={styles.scrollWheel} />
        </motion.div>
        <span>Scroll</span>
      </div>
    </section>
  )
}
