'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { CheckCircle, GraduationCap, Heart, TrendingUp } from 'lucide-react'
import styles from './About.module.css'

const points = [
  {
    icon: GraduationCap,
    title: '熊本大学の現役学生',
    description: '難関を突破した経験を活かして、効果的な学習方法を伝えます。'
  },
  {
    icon: Heart,
    title: '年齢が近く親しみやすい',
    description: '気軽に質問できる雰囲気で、楽しく勉強を続けられます。'
  },
  {
    icon: TrendingUp,
    title: '目標達成をサポート',
    description: '定期テスト対策から受験まで、一人ひとりに寄り添います。'
  }
]

export default function About() {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <motion.div 
            className={styles.imageSection}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.imageWrapper}>
              <Image
                src="/students-image.png"
                alt="楽しく学ぶ高校生たち"
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className={styles.imageDecor} />
            <motion.div 
              className={styles.badge}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <span className={styles.badgeNumber}>100%</span>
              <span className={styles.badgeText}>生徒満足度</span>
            </motion.div>
          </motion.div>

          <motion.div 
            className={styles.contentSection}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <span className={styles.label}>私たちについて</span>
            <h2 className={styles.title}>
              <span className={styles.highlight}>学ぶ楽しさ</span>を、<br />
              一緒に見つけよう
            </h2>
            <p className={styles.description}>
              熊大家庭教師サークルは、熊本大学の学生が中心となって運営する家庭教師グループです。
              私たちは単に勉強を教えるだけでなく、お子様が「わかる喜び」を感じ、
              自ら学ぶ力を身につけられるようサポートします。
            </p>

            <div className={styles.pointsList}>
              {points.map((point, index) => (
                <motion.div 
                  key={index}
                  className={styles.pointItem}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  <div className={styles.pointIcon}>
                    <point.icon size={22} />
                  </div>
                  <div className={styles.pointContent}>
                    <h4>{point.title}</h4>
                    <p>{point.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

