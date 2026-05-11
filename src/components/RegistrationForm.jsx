import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { GraduationCap, Send, Loader2, User, Mail, Phone } from 'lucide-react'

const certificateSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  highestEducation: z.string().min(1, 'Please select your highest education'),
  kcseGrade: z.string().min(1, 'Please enter your KCSE grade'),
  studyMode: z.string().min(1, 'Please select your preferred study mode'),
  workExperience: z.string().optional(),
  message: z.string().optional()
})

const diplomaSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  highestEducation: z.string().min(1, 'Please select your highest education'),
  kcseGrade: z.string().min(1, 'Please enter your KCSE grade'),
  studyMode: z.string().min(1, 'Please select your preferred study mode'),
  workExperience: z.string().optional(),
  certificateInCounseling: z.string().optional(),
  message: z.string().optional()
})

const educationLevels = [
  'KCSE',
  'High School Diploma',
  'Certificate',
  'Diploma',
  'Bachelor\'s Degree',
  'Master\'s Degree',
  'PhD',
  'Other'
]

const kcseGrades = [
  'A',
  'A-',
  'B+',
  'B',
  'B-',
  'C+',
  'C',
  'C-',
  'D+',
  'D',
  'D-',
  'E'
]

const studyModes = {
  certificate: ['Full-Time', 'Weekends', 'Online'],
  diploma: ['Proficiency', 'Online']
}

const RegistrationForm = ({ programType = 'certificate' }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const schema = programType === 'certificate' ? certificateSchema : diplomaSchema
  const apiEndpoint = programType === 'certificate' ? '/api/register/certificate' : '/api/register/diploma'

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema)
  })

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitStatus({ 
          type: 'success', 
          message: `${programType === 'certificate' ? 'Certificate' : 'Diploma'} program registration submitted successfully! We will contact you within 24 hours to discuss the admission process.` 
        })
        reset()
      } else {
        setSubmitStatus({ type: 'error', message: result.message || 'Failed to submit registration. Please try again.' })
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Network error. Please check your connection and try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white border border-gray-200 p-8 rounded-sm shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <GraduationCap className="w-5 h-5 text-primary" strokeWidth={1.5} />
        <h3 className="text-lg font-serif text-primary font-bold">
          Register for {programType === 'certificate' ? 'Certificate' : 'Diploma'} Program
        </h3>
      </div>

      {submitStatus && (
        <div className={`p-4 rounded-sm mb-6 ${
          submitStatus.type === 'success' 
            ? 'bg-green-50 text-green-800 border border-green-200' 
            : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          {submitStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                {...register('name')}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
                placeholder="Your full name"
              />
            </div>
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="email"
                {...register('email')}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
                placeholder="your.email@example.com"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="tel"
                {...register('phone')}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
                placeholder="07XX XXX XXX"
              />
            </div>
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Highest Education *
            </label>
            <select
              {...register('highestEducation')}
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
            >
              <option value="">Select education level</option>
              {educationLevels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
            {errors.highestEducation && (
              <p className="text-red-500 text-xs mt-1">{errors.highestEducation.message}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              KCSE Grade *
            </label>
            <select
              {...register('kcseGrade')}
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
            >
              <option value="">Select KCSE grade</option>
              {kcseGrades.map(grade => (
                <option key={grade} value={grade}>{grade}</option>
              ))}
            </select>
            {errors.kcseGrade && (
              <p className="text-red-500 text-xs mt-1">{errors.kcseGrade.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Study Mode *
            </label>
            <select
              {...register('studyMode')}
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
            >
              <option value="">Select study mode</option>
              {studyModes[programType].map(mode => (
                <option key={mode} value={mode}>{mode}</option>
              ))}
            </select>
            {errors.studyMode && (
              <p className="text-red-500 text-xs mt-1">{errors.studyMode.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Work Experience
          </label>
          <textarea
            {...register('workExperience')}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors resize-none"
            placeholder="Briefly describe any relevant work experience..."
          />
          {errors.workExperience && (
            <p className="text-red-500 text-xs mt-1">{errors.workExperience.message}</p>
          )}
        </div>

        {programType === 'diploma' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Do you have a Certificate in Counseling?
            </label>
            <select
              {...register('certificateInCounseling')}
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
            >
              <option value="">Select option</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="In Progress">Currently pursuing</option>
            </select>
            {errors.certificateInCounseling && (
              <p className="text-red-500 text-xs mt-1">{errors.certificateInCounseling.message}</p>
            )}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Additional Information
          </label>
          <textarea
            {...register('message')}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors resize-none"
            placeholder="Any additional information or questions about the program..."
          />
          {errors.message && (
            <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-white px-6 py-3 rounded-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Register for {programType === 'certificate' ? 'Certificate' : 'Diploma'} Program
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default RegistrationForm
