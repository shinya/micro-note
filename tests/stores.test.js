import assert from 'node:assert/strict'
import test from 'node:test'

import { useLabelStore } from '../src/stores/labelStore.js'
import { useNoteStore } from '../src/stores/noteStore.js'

test('メモを Tauri なしで取得・編集できる', async () => {
  const store = useNoteStore()
  await store.fetchNotes()
  assert.equal(store.error.value, undefined)
  assert.ok(store.notes.value.length > 0)

  await store.saveNote('新しいメモ')
  const note = store.notes.value[0]
  assert.equal(note.content, '新しいメモ')

  await store.updateFavorite(note.id, true)
  await store.updateNoteLabel(note.id, 'mock-1')
  assert.equal(note.is_favorite, true)
  assert.equal(note.label_id, 'mock-1')

  await store.deleteNote(note.id)
  assert.ok(!store.notes.value.includes(note))
})

test('ラベルを Tauri なしで取得・編集できる', async () => {
  const store = useLabelStore()
  await store.fetchLabels()
  assert.ok(store.labels.value.length > 0)

  await store.saveLabel('予定', '#123456')
  const label = store.labels.value.at(-1)
  assert.equal(label.name, '予定')

  await store.updateLabel(label.id, 'メモ', '#234567')
  assert.equal(label.name, 'メモ')
  assert.equal(label.color, '#234567')

  await store.deleteLabel(label.id)
  assert.ok(!store.labels.value.includes(label))
})
