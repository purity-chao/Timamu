import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Calendar, Clock, Send, Loader2, User } from 'lucide-react'

const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  sessionType: z.string().min(1, 'Please select a session type'),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  message: z.string().optional()
})

const sessionTypes = [
  'Individual Therapy Session',
  'Couples Counseling',
  'Family Therapy',
  'Child Therapy',
  'Trauma Support',
  'Career Counseling',
  'Marital Therapy'
]

const BookingForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(bookingSchema)
  })

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      let result;
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        result = await response.json();
      } else {
        throw new Error(response.status === 504 
          ? 'Backend server is offline' 
          : 'Received unexpected response from server');
      }

      if (response.ok) {
        setSubmitStatus({ 
          type: 'success', 
          message: 'Booking request submitted successfully! We will contact you within 24 hours to confirm your appointment.' 
        })
        reset()
      } else {
        setSubmitStatus({ type: 'error', message: result.message || 'Failed to submit booking. Please try again.' })
      }
    } catch (error) {
      console.error("Booking error:", error);
      setSubmitStatus({ 
        type: 'error', 
        message: error.message === 'Backend server is offline' 
          ? 'The server is currently offline. Please try again later.'
          : 'Network error. Please check your connection and try again.' 
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white border border-gray-200 p-8 rounded-sm shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="w-5 h-5 text-primary" strokeWidth={1.5} />
        <h3 className="text-lg font-serif text-primary font-bold">Book a Therapy Session</h3>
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
              Name *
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
              Email *
            </label>
            <input
              type="email"
              {...register('email')}
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
              placeholder="your.email@example.com"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone
            </label>
            <input
              type="tel"
              {...register('phone')}
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
              placeholder="07XX XXX XXX"
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Session Type *
            </label>
            <select
              {...register('sessionType')}
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
            >
              <option value="">Select a session type</option>
              {sessionTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.sessionType && (
              <p className="text-red-500 text-xs mt-1">{errors.sessionType.message}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="date"
                {...register('preferredDate')}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
              />
            </div>
            {errors.preferredDate && (
              <p className="text-red-500 text-xs mt-1">{errors.preferredDate.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Time
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                {...register('preferredTime')}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
              >
                <option value="">Select time</option>
                <option value="9:00 AM">9:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="2:00 PM">2:00 PM</option>
                <option value="3:00 PM">3:00 PM</option>
                <option value="4:00 PM">4:00 PM</option>
              </select>
            </div>
            {errors.preferredTime && (
              <p className="text-red-500 text-xs mt-1">{errors.preferredTime.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Additional Information
          </label>
          <textarea
            {...register('message')}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors resize-none"
            placeholder="Any specific concerns or requirements for your session..."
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
              Book Session
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default BookingForm
