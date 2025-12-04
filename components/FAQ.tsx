'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import styles from './FAQ.module.css'

const faqs = [
  {
    question: '対象エリアはどこですか？',
    answer: '熊本市を中心に、熊本県内全域で対応しております。オンライン授業も可能ですので、遠方の方もお気軽にご相談ください。'
  },
  {
    question: '講師はどのような方ですか？',
    answer: '熊本大学に在籍する現役学生です。指導に情熱を持ち、教育に真剣に取り組む学生を厳選しています。教え方のトレーニングも行っており、質の高い指導を提供します。'
  },
  {
    question: '授業料以外に費用はかかりますか？',
    answer: '入会金（10,000円）と授業料、実費での交通費のみです。教材費や管理費などの追加料金は一切ありません。お手持ちの教科書や問題集を使用しますので、教材を別途購入いただく必要もありません。'
  },
  {
    question: '授業の頻度や時間は選べますか？',
    answer: 'はい、ご家庭のご都合に合わせて柔軟に対応いたします。週1回〜複数回、60分・90分・120分など、お子様の目標や生活リズムに合わせてご相談ください。'
  },
  {
    question: '途中で講師の変更は可能ですか？',
    answer: 'もちろん可能です。お子様との相性が合わない場合は、遠慮なくお申し出ください。最適な講師をお探しします。'
  },
  {
    question: '体験授業はありますか？',
    answer: '現在、無料カウンセリングを実施しております。講師と直接お話しいただき、指導方針やお子様の現状について詳しくご相談いただけます。LINEからお気軽にお申し込みください。'
  },
  {
    question: 'どの教科に対応していますか？',
    answer: '小学生から高校生まで、主要5教科（国語・数学/算数・英語・理科・社会）すべてに対応しています。また、講師によっては専門的な科目にも対応可能です。'
  },
  {
    question: 'オンライン授業は可能ですか？',
    answer: 'はい、ZoomやGoogle Meetなどを使用したオンライン授業にも対応しております。対面授業と同様の質の高い指導を提供いたします。'
  }
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.label}>よくある質問</span>
          <h2 className={styles.title}>
            ご不明な点は<br />
            <span className={styles.highlight}>お気軽にお問い合わせください</span>
          </h2>
        </motion.div>

        <motion.div 
          className={styles.faqList}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`${styles.faqItem} ${openIndex === index ? styles.open : ''}`}
            >
              <button
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span className={styles.questionText}>{faq.question}</span>
                <span className={styles.toggleIcon}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className={styles.faqAnswer}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>

        <motion.div 
          className={styles.moreQuestions}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p>その他のご質問がありましたら、お気軽にお問い合わせください</p>
        </motion.div>
      </div>
    </section>
  )
}

