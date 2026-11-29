import { Info } from 'lucide-react'

interface DemoBannerProps {
  message?: string
  type?: 'demo' | 'legal' | 'info'
}

const configs = {
  demo: {
    bg: 'bg-amber-50 border-amber-200',
    icon: 'text-amber-600',
    text: 'text-amber-800',
    label: 'DEMO MODE',
    default: 'This section uses demo data only. No real personal information is stored or processed.',
  },
  legal: {
    bg: 'bg-blue-50 border-blue-200',
    icon: 'text-blue-600',
    text: 'text-blue-800',
    label: 'INFORMATIONAL ONLY',
    default: 'This guidance is for informational purposes only and does not constitute legal advice. Always consult a qualified lawyer or official government source for your specific situation.',
  },
  info: {
    bg: 'bg-teal-50 border-teal-200',
    icon: 'text-teal-600',
    text: 'text-teal-800',
    label: 'NOTE',
    default: '',
  },
}

export function DemoBanner({ message, type = 'demo' }: DemoBannerProps) {
  const config = configs[type]
  return (
    <div className={`flex items-start gap-3 p-4 rounded-lg border ${config.bg} mb-6`}>
      <Info className={`w-5 h-5 mt-0.5 flex-shrink-0 ${config.icon}`} />
      <div className={`text-sm ${config.text}`}>
        <span className="font-semibold">{config.label}: </span>
        {message ?? config.default}
      </div>
    </div>
  )
}
