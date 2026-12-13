import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingScreen } from '../components/delivery/BookingScreen'
import { SelectionModal } from '../components/delivery/SelectionModal'
import { Button, InputField } from '../components/ui/Controls'
import { Modal } from '../components/ui/Feedback'
import './customer-stage4.css'

type ModalKind = 'feedback' | 'thanks' | 'rating' | null

export function DeliveryCompletedPage() {
  const navigate = useNavigate()
  const [rating, setRating] = useState(4)
  const [feedback, setFeedback] = useState('Share what went well')
  const [modal, setModal] = useState<ModalKind>(null)

  const submitFeedback = () => {
    setModal(rating ? 'thanks' : 'rating')
  }

  return (
    <BookingScreen
      title="Order CS-1042"
      backTo="/orders"
      actionArea={
        <>
          <Button onClick={submitFeedback}>Submit feedback</Button>
          <button
            type="button"
            className="completed-secondary-action"
            onClick={() => navigate('/home')}
          >
            Back to Home
          </button>
        </>
      }
    >
      <section className="completed-message">
        <div className="completed-illustration" aria-hidden="true">
          <img
            className="completed-illustration__ground"
            src="/assets/customer/delivery-ground.svg"
            width="136"
            height="20"
            alt=""
          />
          <img
            className="completed-illustration__parcel"
            src="/assets/customer/delivery-parcel.svg"
            width="98.5"
            height="99.5"
            alt=""
          />
          <img
            className="completed-illustration__success"
            src="/assets/customer/delivery-success.svg"
            width="48.5"
            height="48.5"
            alt=""
          />
        </div>
        <h1>Delivery completed</h1>
        <p>CS-1042 · Received at 16:08</p>
      </section>

      <section className="completed-summary">
        <div>
          <span>Received by</span>
          <strong>Jordan Lee</strong>
        </div>
        <div>
          <span>Drop-off</span>
          <strong>52 Market Avenue</strong>
        </div>
        <div>
          <span>Total paid</span>
          <strong>$12.50</strong>
        </div>
      </section>

      <section className="completed-rating">
        <h2>Rate this delivery</h2>
        <div className="completed-rating__stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              type="button"
              key={star}
              className={star <= rating ? 'completed-rating__star--selected' : ''}
              aria-label={`Rate ${star} out of 5`}
              onClick={() => setRating(star)}
            >
              <img src="/assets/customer/star.svg" width="24" height="24" alt="" />
            </button>
          ))}
        </div>
      </section>

      <InputField
        label="Feedback"
        value={feedback}
        helperText="Optional"
        onClick={() => setModal('feedback')}
        onChange={(event) => setFeedback(event.target.value)}
      />

      {modal === 'feedback' ? (
        <SelectionModal
          title="Delivery feedback"
          description="Choose a sample comment to accompany your rating."
          options={[
            { label: 'Arrived on time' },
            { label: 'Clear delivery updates' },
            { label: 'Friendly handoff' },
          ]}
          onSelect={(label) => {
            setFeedback(label)
            setModal(null)
          }}
          onClose={() => setModal(null)}
        />
      ) : null}

      {modal === 'thanks' ? (
        <Modal
          title="Thanks for your feedback"
          description="Your rating has been recorded for this demo order."
          onClose={() => setModal(null)}
        >
          <Button onClick={() => navigate('/home')}>Back to Home</Button>
        </Modal>
      ) : null}

      {modal === 'rating' ? (
        <Modal
          title="Choose a rating"
          description="Select one to five stars before submitting feedback."
          onClose={() => setModal(null)}
        >
          <Button onClick={() => setModal(null)}>Back to rating</Button>
        </Modal>
      ) : null}
    </BookingScreen>
  )
}
