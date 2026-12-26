'use client'

import dynamic from 'next/dynamic'

const MDPreview = dynamic(
  () => import('@uiw/react-md-editor').then((mod) => mod.default.Markdown),
  {
    ssr: false,
    loading: () => <div className="bg-muted/20 h-40 animate-pulse rounded" />,
  },
)

interface MarkdownRendererProps {
  content: string
}

/** Los colores los pone mundos.css, para que siga el modo claro u oscuro. */
export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="md-renderer">
      <MDPreview source={content} />
    </div>
  )
}
