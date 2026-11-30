import test from 'node:test'
import assert from 'node:assert/strict'
import { isVideoFile, videoCacheKey } from './video-file.ts'

test('isVideoFile matches supported video extensions case-insensitively', () => {
  assert.equal(isVideoFile('clip.mp4'), true)
  assert.equal(isVideoFile('CLIP.MOV'), true)
  assert.equal(isVideoFile('demo.webm'), true)
  assert.equal(isVideoFile('movie.m4v'), true)
  assert.equal(isVideoFile('sample.ogv'), true)
  assert.equal(isVideoFile('cover.jpg'), false)
  assert.equal(isVideoFile('notes.md'), false)
  assert.equal(isVideoFile('mp4'), false)
})

test('videoCacheKey distinguishes presented files and attachments', () => {
  assert.equal(videoCacheKey({ name: 'a.mp4', seq: 12, index: 0 }, 's1'), 's1:seq:12:0:a.mp4')
  assert.equal(videoCacheKey({ name: 'a.mp4', seq: 12, index: 1, sessionId: 's2' }, 's1'), 's2:seq:12:1:a.mp4')
  assert.equal(videoCacheKey({ name: 'a.mp4', attachmentId: 'att-1' }, 's1'), 's1:att:att-1')
})
