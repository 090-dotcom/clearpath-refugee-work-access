import { useRef, useState } from 'react'
import { CheckCircle2, Circle, Upload, FileCheck, FileText, Trash2, Lock } from 'lucide-react'
import { DOCUMENT_CATEGORIES } from '../data/demoData'
import { useCategorizedChecklist } from '../hooks/useChecklist'
import { Card, CardTitle } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { DemoBanner } from '../components/ui/DemoBanner'
import { ProgressBar } from '../components/ui/ProgressBar'

interface UploadedFile {
  id: string
  name: string
  size: number
  uploadedAt: string
  categoryId: string
  status: 'demo_stored' | 'verified_demo'
}

const MAX_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = ['application/pdf', 'image/png', 'image/jpeg']

export function DocumentsPage() {
  const { categories, toggleItem, completedCount, total, percent } = useCategorizedChecklist(
    'clearpath_doc_checklist',
    DOCUMENT_CATEGORIES.map(({ id, items }) => ({ id, items }))
  )
  const [uploads, setUploads] = useState<UploadedFile[]>([])
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)

  const handleFiles = (files: FileList | null, categoryId: string = 'dc1') => {
    setError(null)
    setSuccess(null)
    if (!files || files.length === 0) return

    const newUploads: UploadedFile[] = []
    for (const file of Array.from(files)) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setError(`${file.name}: only PDF, PNG or JPEG files are accepted.`)
        continue
      }
      if (file.size > MAX_SIZE) {
        setError(`${file.name}: file exceeds 5MB limit.`)
        continue
      }
      newUploads.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        size: file.size,
        uploadedAt: new Date().toISOString(),
        categoryId,
        status: 'demo_stored',
      })
    }

    if (newUploads.length > 0) {
      setUploads((prev) => [...newUploads, ...prev])
      setSuccess(
        `${newUploads.length} file${newUploads.length > 1 ? 's' : ''} recorded in demo mode. File contents are NOT stored — only the file name and metadata are kept for this prototype.`
      )
    }
  }

  const removeUpload = (id: string) => {
    setUploads((prev) => prev.filter((u) => u.id !== id))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Documents</h1>
        <p className="text-slate-500 mt-1 text-sm">
          Track your document readiness and manage your verification checklist.
        </p>
      </div>

      <DemoBanner
        message="In this demo, uploaded files are never stored on any server. Only file names and sizes are shown to demonstrate the interface. Real document storage requires encrypted, access-controlled infrastructure."
      />

      {/* Overall progress */}
      <Card>
        <div className="flex items-center justify-between mb-2">
          <CardTitle>Document Verification Status</CardTitle>
          <Badge variant={percent === 100 ? 'success' : percent > 50 ? 'teal' : 'warning'}>
            {completedCount}/{total} documents
          </Badge>
        </div>
        <ProgressBar value={percent} showLabel color="teal" size="lg" />
      </Card>

      {/* Upload zone */}
      <Card>
        <CardTitle className="mb-1">Upload Documents</CardTitle>
        <p className="text-sm text-slate-500 mb-4">PDF, PNG or JPEG up to 5MB</p>
        <div
          className={`relative border-2 border-dashed rounded-xl p-10 text-center transition-all cursor-pointer
            ${dragActive ? 'border-teal-500 bg-teal-50' : 'border-slate-300 hover:border-teal-400 hover:bg-slate-50'}`}
          onDragEnter={(e) => { e.preventDefault(); setDragActive(true) }}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
          onDragLeave={(e) => { e.preventDefault(); setDragActive(false) }}
          onDrop={(e) => {
            e.preventDefault()
            setDragActive(false)
            handleFiles(e.dataTransfer.files)
          }}
          onClick={() => fileInput.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && fileInput.current?.click()}
        >
          <input
            ref={fileInput}
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg"
            className="hidden"
            onChange={(e) => {
              handleFiles(e.target.files)
              e.target.value = ''
            }}
          />
          <Upload className="w-10 h-10 mx-auto text-slate-400 mb-3" />
          <p className="text-sm font-medium text-slate-700">
            Drag files here or click to browse
          </p>
          <p className="text-xs text-slate-400 mt-1 flex items-center justify-center gap-1">
            <Lock className="w-3 h-3" /> Demo mode — file contents are never uploaded
          </p>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700">
            {success}
          </div>
        )}

        {uploads.length > 0 && (
          <div className="mt-6 space-y-2">
            <h4 className="text-sm font-semibold text-slate-700">Recorded Files (Demo)</h4>
            {uploads.map((u) => {
              return (
                <div key={u.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <FileText className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-700 truncate">{u.name}</div>
                    <div className="text-xs text-slate-400">
                      {(u.size / 1024).toFixed(0)} KB · {new Date(u.uploadedAt).toLocaleString()}
                    </div>
                  </div>
                  <Badge variant="warning">Demo record only</Badge>
                  <button
                    onClick={() => removeUpload(u.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                    aria-label={`Remove ${u.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </Card>

      {/* Checklist by category */}
      <div className="grid md:grid-cols-2 gap-6">
        {categories.map((cat) => {
          const meta = DOCUMENT_CATEGORIES.find((c) => c.id === cat.id)
          const catCompleted = cat.items.filter((i) => i.completed).length
          const catTotal = cat.items.length
          const catPercent = Math.round((catCompleted / catTotal) * 100)
          return (
            <Card key={cat.id} bordered>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <CardTitle className="text-base">{meta?.name ?? cat.id}</CardTitle>
                  <p className="text-xs text-slate-500 mt-0.5">{meta?.description}</p>
                </div>
                <Badge variant={catPercent === 100 ? 'success' : 'warning'}>
                  {catCompleted}/{catTotal}
                </Badge>
              </div>

              <ProgressBar value={catPercent} color={catPercent === 100 ? 'green' : 'teal'} size="sm" />

              <div className="mt-4 space-y-1">
                {cat.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleItem(cat.id, item.id)}
                    className={`w-full flex items-start gap-3 p-2.5 rounded-lg text-left transition-all cursor-pointer
                      ${item.completed ? 'bg-teal-50/60' : 'hover:bg-slate-50'}`}
                  >
                    {item.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <div className={`text-sm font-medium ${item.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                        {item.label}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">{item.description}</div>
                      {item.source && item.sourceUrl && (
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 mt-1 text-xs text-teal-600 hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FileCheck className="w-3 h-3" /> {item.source}
                        </a>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
