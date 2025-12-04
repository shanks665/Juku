'use client'

import { motion } from 'framer-motion'
import { Check, Sparkles, ArrowRight } from 'lucide-react'
import styles from './Pricing.module.css'

const plans = [
  {
    grade: '小学生',
    price: '3,000',
    unit: '円/60分',
    features: [
      '基礎学力の定着',
      '学習習慣の形成',
      '中学受験対策',
      '苦手科目の克服'
    ],
    popular: false
  },
  {
    grade: '中学生',
    price: '3,500',
    unit: '円/60分',
    features: [
      '定期テスト対策',
      '高校受験対策',
      '内申点アップ',
      '5教科対応'
    ],
    popular: true
  },
  {
    grade: '高校生',
    price: '4,000',
    unit: '円/60分',
    features: [
      '大学受験対策',
      '共通テスト対策',
      '推薦・AO対策',
      '志望校別指導'
    ],
    popular: false
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
}

export default function Pricing() {
  return (
    <section id="pricing" className={styles.pricing}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.label}>料金プラン</span>
          <h2 className={styles.title}>
            <span className={styles.highlight}>シンプル</span>で<br />
            <span className={styles.highlight}>わかりやすい</span>料金体系
          </h2>
          <p className={styles.subtitle}>
            入会金と授業料のみ。教材費や管理費などの追加料金は一切ありません。
          </p>
        </motion.div>

        <motion.div 
          className={styles.plansGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`${styles.planCard} ${plan.popular ? styles.popular : ''}`}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              {plan.popular && (
                <div className={styles.popularBadge}>
                  <Sparkles size={14} />
                  <span>人気</span>
                </div>
              )}
              <div className={styles.planHeader}>
                <h3 className={styles.planGrade}>{plan.grade}</h3>
                <div className={styles.priceWrapper}>
                  <span className={styles.price}>{plan.price}</span>
                  <span className={styles.unit}>{plan.unit}</span>
                </div>
              </div>
              <ul className={styles.featuresList}>
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className={styles.featureItem}>
                    <Check size={18} className={styles.checkIcon} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="https://lin.ee/3fVTz0w" target="_blank" rel="noopener noreferrer" className={styles.planButton}>
                無料相談
                <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className={styles.additionalInfo}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>💰</div>
            <div className={styles.infoContent}>
              <h4>入会金</h4>
              <p className={styles.infoPrice}>10,000<span>円</span></p>
              <span className={styles.infoNote}>初回のみ</span>
            </div>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>📝</div>
            <div className={styles.infoContent}>
              <h4>教材費</h4>
              <p className={styles.infoPrice}>0<span>円</span></p>
              <span className={styles.infoNote}>お手持ちの教材を使用</span>
            </div>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>🚌</div>
            <div className={styles.infoContent}>
              <h4>交通費</h4>
              <p className={styles.infoPrice}>実費<span></span></p>
              <span className={styles.infoNote}>エリアにより異なります</span>
            </div>
          </div>
        </motion.div>

        <motion.p 
          className={styles.note}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          ※ 授業時間は60分・90分・120分から選択可能です。詳細はお問い合わせください。
        </motion.p>
      </div>
    </section>
  )
}

