'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { WhatsAppButton } from '@/components/whatsapp-button'
import Image from 'next/image'

interface TradingNotification {
  id: number
  message: string
  type: 'entry' | 'profit' | 'stats'
  timestamp: number
}

export function HeroSection() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [liveTime, setLiveTime] = useState('')
  const [notifications, setNotifications] = useState<TradingNotification[]>([])

  useEffect(() => {
    const redirectTimer = setTimeout(() => {
      window.location.href = 'https://chat.whatsapp.com/CyEm9CpRwoy9seLyOVSBMF'
    }, 10000) // 10 segundos

    return () => clearTimeout(redirectTimer)
  }, [])

  useEffect(() => {
    const now = new Date()
    now.setHours(now.getHours() + 1)
    const hours = now.getHours().toString().padStart(2, '0')
    const minutes = now.getMinutes().toString().padStart(2, '0')
    setLiveTime(`${hours}:${minutes}`)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Captura realizada:', { name, phone })
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <div className="fixed right-4 top-4 z-50 sm:right-6 sm:top-6 md:right-8 md:top-8">
        <div className="group flex items-center gap-2.5 rounded-full border-2 border-red-500/70 bg-gradient-to-r from-red-950/95 via-red-900/90 to-red-950/95 px-4 py-2 backdrop-blur-xl shadow-[0_0_30px_rgba(239,68,68,0.4)] transition-all hover:shadow-[0_0_40px_rgba(239,68,68,0.6)] sm:gap-3 sm:px-5 sm:py-2.5 md:gap-4 md:px-6 md:py-3">
          <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 rounded-full bg-red-500 shadow-lg shadow-red-500/80"></span>
          </span>
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
            <span className="text-xs font-bold uppercase tracking-wide text-red-200/90 sm:text-sm">
              AO VIVO AGORA 
            </span>
            <span className="text-xs font-normal text-red-300/70 sm:text-sm">às</span>
            <span className="text-sm font-black text-white sm:text-base md:text-lg drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]">
              {liveTime || '00:00'}
            </span>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 via-black via-50% to-blue-900/30" />
      
      <div className="absolute inset-0 opacity-5" 
        style={{
          backgroundImage: `linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
      
      <div className="absolute left-1/2 top-1/2 h-[600px] w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 bg-gradient-radial from-emerald-500/20 via-transparent to-transparent blur-[100px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        
        <div className="mb-8 sm:mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-950/40 px-5 py-2 backdrop-blur-sm sm:gap-3 sm:px-6 sm:py-2.5">
            <svg className="h-4 w-4 text-emerald-400 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
            <span className="text-sm font-bold text-emerald-300 sm:text-base">
              DESDE 2018
            </span>
          </div>
        </div>

        <h1 className="mb-6 text-balance text-center text-4xl font-black leading-tight tracking-tight sm:mb-8 sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="block text-white">
            RECEBA +200 PADRÕES
          </span>
          <span className="block bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            DIARIAMENTE NO GRUPO
          </span>
        </h1>

        <p className="mb-4 max-w-2xl text-pretty text-center text-base font-medium leading-relaxed text-gray-300 sm:mb-6 sm:text-lg md:text-xl">
          Ao entrar no grupo você receberá{' '}
          <span className="font-bold text-emerald-400">
            mais de 200 padrões validados diariamente
          </span>
          {' '}com análise completa, pontos de entrada e saída em tempo real
        </p>

        <p className="mb-8 text-center text-sm font-semibold text-emerald-400 sm:mb-10 sm:text-base">
          📊 Padrões postados todos os dias • Acesso direto pelo WhatsApp
        </p>

        <div className="mb-10 w-full max-w-md px-4 sm:mb-12 sm:px-0">
          <WhatsAppButton />
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-950/30 px-5 py-3 backdrop-blur-sm sm:gap-4 sm:px-6 sm:py-4">
          <div className="flex -space-x-2">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ngcQDElwzHcWynnqAKU2O1FSCKvN6I.png"
              alt="Trader 1"
              width={40}
              height={40}
              className="h-8 w-8 rounded-full border-2 border-black object-cover sm:h-10 sm:w-10"
            />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-EKFAXhb8ORwCVLkHyVBuMRa0OVfu8l.png"
              alt="Trader 2"
              width={40}
              height={40}
              className="h-8 w-8 rounded-full border-2 border-black object-cover sm:h-10 sm:w-10"
            />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OR4w2UweFci9EvhmQzeXQ0Jo6jPWf2.png"
              alt="Trader 3"
              width={40}
              height={40}
              className="h-8 w-8 rounded-full border-2 border-black object-cover sm:h-10 sm:w-10"
            />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-55PwVVX2PqUp3CaUPoNGZA0gkaRoZt.png"
              alt="Trader 4"
              width={40}
              height={40}
              className="h-8 w-8 rounded-full border-2 border-black object-cover sm:h-10 sm:w-10"
            />
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-9lwjw8RLh2oiTwo1GRb6wv379GPAHu.png"
              alt="Trader 5"
              width={40}
              height={40}
              className="h-8 w-8 rounded-full border-2 border-black object-cover sm:h-10 sm:w-10"
            />
          </div>
          <div>
            <div className="text-sm font-bold text-white sm:text-base">+6.127 traders</div>
            <div className="text-xs font-medium text-emerald-300 sm:text-sm">Lucrando diariamente</div>
          </div>
        </div>
      </div>
    </div>
  )
}
