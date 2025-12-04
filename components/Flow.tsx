'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Users, FileText, BookOpen } from 'lucide-react'
import styles from './Flow.module.css'

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'お問い合わせ',
    description: 'LINEまたはお電話にて、お気軽にご連絡ください。お子様の現状や目標をお聞かせください。',
    color: '#06C755'
  },
  {
    number: '02',
    icon: Users,
    title: '無料カウンセリング',
    description: '講師と直接お話しいただき、指導方針やご要望を確認。お子様に合った学習プランをご提案します。',
    color: '#F5A623'
  },
  {
    number: '03',
    icon: FileText,
    title: '講師マッチング',
    description: 'お子様の性格や学習スタイルに合った講師をご紹介。相性を重視した最適なマッチングを行います。',
    color: '#1E6091'
  },
  {
    number: '04',
    icon: BookOpen,
    title: '授業開始',
    description: 'いよいよ授業スタート！定期的な進捗報告と、いつでも相談できる体制でサポートします。',
    color: '#2D5A27'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5
    }
  }
}

export default function Flow() {
  return (
    <section id="flow" className={styles.flow}>
      <div className={styles.backgroundDecor} />
      
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.label}>ご利用の流れ</span>
          <h2 className={styles.title}>
            <span className={styles.highlight}>4つのステップ</span>で<br />
            簡単スタート
          </h2>
          <p className={styles.subtitle}>
            お問い合わせから授業開始まで、丁寧にサポートいたします。
          </p>
        </motion.div>

        <motion.div 
          className={styles.stepsContainer}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className={styles.stepCard}
              variants={itemVariants}
            >
              <div className={styles.stepLeft}>
                <span className={styles.stepNumber} style={{ color: step.color }}>
                  {step.number}
                </span>
                {index < steps.length - 1 && (
                  <div className={styles.stepLine} />
                )}
              </div>
              <div className={styles.stepContent}>
                <div 
                  className={styles.stepIconWrapper}
                  style={{ background: `${step.color}15`, color: step.color }}
                >
                  <step.icon size={24} />
                </div>
                <div className={styles.stepText}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDescription}>{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className={styles.ctaSection}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className={styles.ctaText}>
            まずはお気軽にご相談ください
          </p>
          <a href="https://lin.ee/3fVTz0w" target="_blank" rel="noopener noreferrer" className={styles.ctaButton}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
            </svg>
            LINEで無料相談
          </a>
        </motion.div>
      </div>
    </section>
  )
}

