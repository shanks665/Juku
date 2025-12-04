'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Clock, Heart, Wallet, Target, MessageCircle, Users, TrendingUp } from 'lucide-react'
import styles from './Features.module.css'

const features = [
  {
    icon: GraduationCap,
    title: '現役熊大生が指導',
    description: '熊本大学に在籍する現役学生が、実体験に基づいた効果的な学習方法を伝授します。受験のリアルな体験談も聞けます。',
    color: '#2D5A27'
  },
  {
    icon: Heart,
    title: '親しみやすい授業',
    description: '年齢が近いからこそ、気軽に質問できる環境。お兄さん・お姉さんのような存在として、楽しく学習をサポートします。',
    color: '#F5A623'
  },
  {
    icon: Wallet,
    title: '格安の料金設定',
    description: '大手塾や家庭教師サービスと比較して、圧倒的にリーズナブルな料金。家計に優しい価格で質の高い指導を提供。',
    color: '#1E6091'
  },
  {
    icon: Target,
    title: '一人ひとりに合わせた指導',
    description: 'お子様の学力レベル、目標、性格に合わせたオーダーメイドの指導プラン。苦手克服から受験対策まで幅広く対応。',
    color: '#2D5A27'
  },
  {
    icon: Clock,
    title: '柔軟なスケジュール',
    description: 'ご家庭の都合に合わせて、授業日時を調整可能。部活や習い事との両立も安心です。',
    color: '#F5A623'
  },
  {
    icon: MessageCircle,
    title: '保護者様との連携',
    description: '定期的な進捗報告と、いつでも相談できる体制。お子様の成長を一緒に見守ります。',
    color: '#1E6091'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
}

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <div className={styles.backgroundDecor} />
      
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.label}>サークルの特徴</span>
          <h2 className={styles.title}>
            なぜ<span className={styles.highlight}>熊大家庭教師サークル</span>が<br />
            選ばれるのか
          </h2>
          <p className={styles.subtitle}>
            私たちは単なる家庭教師ではありません。<br />
            お子様の「わかる喜び」と「成長」を一緒に追求するパートナーです。
          </p>
        </motion.div>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={styles.card}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div 
                className={styles.iconWrapper}
                style={{ background: `${feature.color}15`, color: feature.color }}
              >
                <feature.icon size={28} strokeWidth={2} />
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
              <div 
                className={styles.cardAccent}
                style={{ background: feature.color }}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className={styles.bottomCta}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className={styles.ctaContent}>
            <div className={styles.ctaIcon}>
              <TrendingUp size={32} />
            </div>
            <div className={styles.ctaText}>
              <h3>まずは無料でご相談ください</h3>
              <p>お子様の現状や目標をお聞かせください。最適な学習プランをご提案します。</p>
            </div>
          </div>
          <a href="https://lin.ee/3fVTz0w" target="_blank" rel="noopener noreferrer" className={styles.ctaButton}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
            </svg>
            LINEで相談する
          </a>
        </motion.div>
      </div>
    </section>
  )
}

