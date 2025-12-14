import { useState } from 'react'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { getFAQAnswer } from '../services/geminiService'

interface FAQItem {
  question: string
  answer: string
}

const staticFAQs: FAQItem[] = [
  {
    question: "What are your hours?",
    answer: "We're open Monday through Friday from 7:00 AM to 2:00 PM, and Saturday from 8:00 AM to 2:00 PM. We're closed on Sundays."
  },
  {
    question: "Do you offer online ordering?",
    answer: "Yes! You can order online through our VividPOS ordering system. Just click the 'Order Online' button on our website."
  },
  {
    question: "Do you offer catering?",
    answer: "Yes, we offer catering services for groups of 10 or more. Please contact us at least 24-48 hours in advance to place a catering order."
  },
  {
    question: "Where are you located?",
    answer: "We're located at 2119 Merced St, Fresno, CA 93721, in downtown Fresno near Selland Arena."
  },
  {
    question: "Do you have vegetarian options?",
    answer: "Yes! We offer several vegetarian options including our Veggie Breakfast Burrito, Veggie Power Bowl, and Greek Salad (without meat)."
  },
  {
    question: "Can I customize my order?",
    answer: "Absolutely! When ordering online through VividPOS, you can customize your meal with various options and add-ons."
  }
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [aiQuestion, setAiQuestion] = useState('')
  const [aiAnswer, setAiAnswer] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleAIQuestion = async () => {
    if (!aiQuestion.trim()) return
    
    setIsLoading(true)
    setAiAnswer('')
    try {
      const answer = await getFAQAnswer(aiQuestion)
      setAiAnswer(answer)
    } catch (error) {
      setAiAnswer('Sorry, I encountered an error. Please contact us directly for assistance.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Have a question? We're here to help!
            </p>
          </div>

          {/* Static FAQs */}
          <div className="space-y-4 mb-12">
            {staticFAQs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 py-4 bg-white border-t border-gray-200">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* AI FAQ Assistant */}
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-8 border border-primary-200">
            <div className="flex items-center space-x-3 mb-4">
              <MessageCircle className="w-6 h-6 text-primary-600" />
              <h3 className="text-2xl font-bold text-gray-900">Ask Us Anything</h3>
            </div>
            <p className="text-gray-700 mb-4">
              Have a question that's not listed above? Ask our AI assistant!
            </p>
            <div className="space-y-4">
              <textarea
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                placeholder="Type your question here..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                rows={3}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.ctrlKey) {
                    handleAIQuestion()
                  }
                }}
              />
              <button
                onClick={handleAIQuestion}
                disabled={isLoading || !aiQuestion.trim()}
                className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Thinking...' : 'Ask Question'}
              </button>
              {aiAnswer && (
                <div className="bg-white rounded-lg p-4 border border-primary-200">
                  <p className="text-gray-700 whitespace-pre-wrap">{aiAnswer}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

