import React from 'react'
import ReactDOM from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import Guide from './pages/Guide.jsx'
import './index.css'
import './motion.css'
import './guide.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <Guide />
    </MotionConfig>
  </React.StrictMode>
)
