import { writeFileSync, readFileSync, existsSync } from 'fs'
import { join } from 'path'

const STORAGE_FILE = join(process.cwd(), 'data', 'submissions.json')

// Ensure data directory exists
import { mkdirSync } from 'fs'
const dataDir = join(process.cwd(), 'data')
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true })
}

export function saveSubmission(submission) {
  try {
    let submissions = []
    
    // Read existing submissions
    if (existsSync(STORAGE_FILE)) {
      const data = readFileSync(STORAGE_FILE, 'utf8')
      submissions = JSON.parse(data)
    }
    
    // Add new submission
    submissions.push(submission)
    
    // Save back to file
    writeFileSync(STORAGE_FILE, JSON.stringify(submissions, null, 2))
    
    return true
  } catch (error) {
    console.error('Error saving submission:', error)
    return false
  }
}

export function getSubmissions() {
  try {
    if (!existsSync(STORAGE_FILE)) {
      return []
    }
    
    const data = readFileSync(STORAGE_FILE, 'utf8')
    return JSON.parse(data)
  } catch (error) {
    console.error('Error reading submissions:', error)
    return []
  }
}

export function updateSubmission(id, updates) {
  try {
    const submissions = getSubmissions()
    const index = submissions.findIndex(sub => sub.id === id)
    
    if (index !== -1) {
      submissions[index] = { ...submissions[index], ...updates }
      writeFileSync(STORAGE_FILE, JSON.stringify(submissions, null, 2))
      return true
    }
    
    return false
  } catch (error) {
    console.error('Error updating submission:', error)
    return false
  }
}

export function deleteSubmission(id) {
  try {
    const submissions = getSubmissions()
    const filteredSubmissions = submissions.filter(sub => sub.id !== id)
    
    writeFileSync(STORAGE_FILE, JSON.stringify(filteredSubmissions, null, 2))
    return true
  } catch (error) {
    console.error('Error deleting submission:', error)
    return false
  }
}
