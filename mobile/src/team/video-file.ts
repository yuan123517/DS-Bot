import type { FileRef } from './file-preview.ts'

const VIDEO_FILE_RE = /\.(mp4|m4v|webm|mov|ogv)$/i

export function isVideoFile(name: string): boolean {
  return VIDEO_FILE_RE.test(String(name ?? '').trim())
}

export function videoCacheKey(file: FileRef, sessionId: string): string {
  const sid = file.sessionId ?? sessionId
  if (file.attachmentId !== undefined) return `${sid}:att:${file.attachmentId}`
  if (file.seq !== undefined) return `${sid}:seq:${file.seq}:${file.index ?? 0}:${file.name}`
  return `${sid}:name:${file.name}`
}
