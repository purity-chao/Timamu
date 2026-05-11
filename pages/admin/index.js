import { useState, useEffect } from 'react'
import { Mail, Calendar, GraduationCap, Award, Filter, Download, Search } from 'lucide-react'

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState([])
  const [filteredSubmissions, setFilteredSubmissions] = useState([])
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const response = await fetch('/api/submissions')
        if (response.ok) {
          const data = await response.json()
          setSubmissions(data)
        }
      } catch (error) {
        console.error('Error fetching submissions:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSubmissions()
  }, [])

  useEffect(() => {
    let filtered = submissions

    // Apply type filter
    if (filter !== 'all') {
      filtered = filtered.filter(sub => sub.type === filter)
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(sub => 
        sub.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.subject?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredSubmissions(filtered)
  }, [submissions, filter, searchTerm])

  const getSubmissionIcon = (type) => {
    switch (type) {
      case 'contact':
        return <Mail className="w-4 h-4" />
      case 'booking':
        return <Calendar className="w-4 h-4" />
      case 'certificate':
        return <GraduationCap className="w-4 h-4" />
      case 'diploma':
        return <Award className="w-4 h-4" />
      default:
        return <Mail className="w-4 h-4" />
    }
  }

  const getSubmissionTypeLabel = (type) => {
    switch (type) {
      case 'contact':
        return 'Contact Inquiry'
      case 'booking':
        return 'Booking Request'
      case 'certificate':
        return 'Certificate Registration'
      case 'diploma':
        return 'Diploma Registration'
      default:
        return 'Unknown'
    }
  }

  const exportToCSV = () => {
    const headers = ['Date', 'Type', 'Name', 'Email', 'Phone', 'Subject/Program', 'Message']
    const csvData = filteredSubmissions.map(sub => [
      new Date(sub.timestamp).toLocaleDateString(),
      getSubmissionTypeLabel(sub.type),
      sub.name || '',
      sub.email || '',
      sub.phone || '',
      sub.subject || sub.sessionType || sub.studyMode || '',
      sub.message || sub.additionalInfo || ''
    ])

    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `timamu-submissions-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const markAsProcessed = async (id) => {
    try {
      const response = await fetch(`/api/submissions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ processed: true }),
      })

      if (response.ok) {
        setSubmissions(prev => 
          prev.map(sub => 
            sub.id === id ? { ...sub, processed: true } : sub
          )
        )
      } else {
        console.error('Failed to mark submission as processed')
      }
    } catch (error) {
      console.error('Error marking submission as processed:', error)
    }
  }

  const deleteSubmission = async (id) => {
    try {
      const response = await fetch(`/api/submissions/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setSubmissions(prev => prev.filter(sub => sub.id !== id))
      } else {
        console.error('Failed to delete submission')
      }
    } catch (error) {
      console.error('Error deleting submission:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-primary mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage submissions and inquiries from Timamu website</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Submissions', count: submissions.length, icon: Mail },
            { label: 'Contact Inquiries', count: submissions.filter(s => s.type === 'contact').length, icon: Mail },
            { label: 'Booking Requests', count: submissions.filter(s => s.type === 'booking').length, icon: Calendar },
            { label: 'Program Registrations', count: submissions.filter(s => s.type === 'certificate' || s.type === 'diploma').length, icon: GraduationCap }
          ].map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-primary">{stat.count}</p>
                </div>
                <stat.icon className="w-8 h-8 text-accent opacity-50" />
              </div>
            </div>
          ))}
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-6 rounded-sm shadow-sm border border-gray-200 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none"
              >
                <option value="all">All Types</option>
                <option value="contact">Contact Inquiries</option>
                <option value="booking">Booking Requests</option>
                <option value="certificate">Certificate Registrations</option>
                <option value="diploma">Diploma Registrations</option>
              </select>
            </div>

            <div className="flex items-center gap-2 flex-1">
              <Search className="w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search by name, email, or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none"
              />
            </div>

            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 px-4 py-2 bg-accent text-primary rounded-sm hover:bg-accent/90 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Submissions List */}
        <div className="bg-white rounded-sm shadow-sm border border-gray-200">
          {filteredSubmissions.length === 0 ? (
            <div className="p-12 text-center">
              <Mail className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No submissions found</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredSubmissions.map((submission) => (
                <div key={submission.id} className={`p-6 ${submission.processed ? 'bg-gray-50' : 'bg-white'}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          {getSubmissionIcon(submission.type)}
                          <span>{getSubmissionTypeLabel(submission.type)}</span>
                        </div>
                        <span className="text-xs text-gray-400">
                          {new Date(submission.timestamp).toLocaleDateString()} {new Date(submission.timestamp).toLocaleTimeString()}
                        </span>
                        {submission.processed && (
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-sm">Processed</span>
                        )}
                      </div>
                      
                      <h3 className="font-semibold text-primary mb-1">{submission.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{submission.email}</p>
                      
                      {submission.phone && (
                        <p className="text-sm text-gray-600 mb-2">Phone: {submission.phone}</p>
                      )}
                      
                      {submission.subject && (
                        <p className="text-sm text-gray-700 mb-2">
                          <span className="font-medium">Subject:</span> {submission.subject}
                        </p>
                      )}
                      
                      {submission.sessionType && (
                        <p className="text-sm text-gray-700 mb-2">
                          <span className="font-medium">Session Type:</span> {submission.sessionType}
                        </p>
                      )}
                      
                      {submission.studyMode && (
                        <p className="text-sm text-gray-700 mb-2">
                          <span className="font-medium">Study Mode:</span> {submission.studyMode}
                        </p>
                      )}
                      
                      {(submission.message || submission.additionalInfo) && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-sm">
                          <p className="text-sm text-gray-700 whitespace-pre-wrap">
                            {submission.message || submission.additionalInfo}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex gap-2 ml-4">
                      {!submission.processed && (
                        <button
                          onClick={() => markAsProcessed(submission.id)}
                          className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-sm hover:bg-green-200 transition-colors"
                        >
                          Mark Processed
                        </button>
                      )}
                      <button
                        onClick={() => deleteSubmission(submission.id)}
                        className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-sm hover:bg-red-200 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
