import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, X, Instagram, Twitter, Mail } from 'lucide-react'
import './App.css'

// ダミー画像データ
const images = [
  { id: 1, src: 'https://picsum.photos/seed/img1/800/800', title: '春の訪れ' },
  { id: 2, src: 'https://picsum.photos/seed/img2/800/800', title: '猫との午後' },
  { id: 3, src: 'https://picsum.photos/seed/img3/800/800', title: 'スイーツパーティー' },
  { id: 4, src: 'https://picsum.photos/seed/img4/800/600', title: 'ポートレート' },
  { id: 5, src: 'https://picsum.photos/seed/img5/800/600', title: '夏の思い出' },
  { id: 6, src: 'https://picsum.photos/seed/img6/800/600', title: '旅の記録' },
]

function App() {
  const [selectedId, setSelectedId] = useState(null)

  return (
    <div className="app-container">
      <header>
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          My Portfolio
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          イラストレーターのポートフォリオサイトへようこそ
        </motion.p>
        <motion.div
          className="social-links"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
        >
          <Twitter size={24} />
          <Instagram size={24} />
          <Mail size={24} />
        </motion.div>
      </header>

      <main>
        <motion.div
          className="gallery-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {images.map((image) => (
            <motion.div
              key={image.id}
              layoutId={`card-${image.id}`}
              className="gallery-item"
              onClick={() => setSelectedId(image.id)}
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.img src={image.src} alt={image.title} />
            </motion.div>
          ))}
        </motion.div>

        <AnimatePresence>
          {selectedId && (
            <motion.div
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
            >
              <motion.div
                layoutId={`card-${selectedId}`}
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.button
                  className="close-button"
                  onClick={() => setSelectedId(null)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={24} />
                </motion.button>
                <motion.img
                  src={images.find(img => img.id === selectedId)?.src}
                  alt="Selected"
                />
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {images.find(img => img.id === selectedId)?.title}
                </motion.h3>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer>
        <p>&copy; 2025 My Portfolio. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
