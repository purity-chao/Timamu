import { updateSubmission, deleteSubmission } from '../../../../lib/storage'

export default async function handler(req, res) {
  const { id } = req.query

  if (req.method === 'PUT') {
    try {
      const { processed } = req.body
      const success = updateSubmission(id, { processed })
      
      if (success) {
        res.status(200).json({ message: 'Submission updated successfully' })
      } else {
        res.status(404).json({ message: 'Submission not found' })
      }
    } catch (error) {
      console.error('Error updating submission:', error)
      res.status(500).json({ message: 'Internal server error' })
    }
  } else if (req.method === 'DELETE') {
    try {
      const success = deleteSubmission(id)
      
      if (success) {
        res.status(200).json({ message: 'Submission deleted successfully' })
      } else {
        res.status(404).json({ message: 'Submission not found' })
      }
    } catch (error) {
      console.error('Error deleting submission:', error)
      res.status(500).json({ message: 'Internal server error' })
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' })
  }
}
