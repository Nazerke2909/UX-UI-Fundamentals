import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingScreen } from '../../components/delivery/BookingScreen'
import { SelectionModal } from '../../components/delivery/SelectionModal'
import { Button, Dropdown, Radio } from '../../components/ui/Controls'
import { useDelivery } from '../../state/delivery-context'
import './delivery.css'

type ModalKind = 'date' | 'today' | 'tomorrow' | null

export function DeliveryTimePage() {
  const navigate = useNavigate()
  const { data, update } = useDelivery()
  const [modal, setModal] = useState<ModalKind>(null)
  const [error, setError] = useState('')

  const validate = () => {
    const nextError =
      data.timing === 'asap' || (data.pickupDate && data.pickupWindow)
        ? ''
        : 'Choose a pickup date and window.'
    setError(nextError)
    if (!nextError) {
      navigate('/delivery/estimate')
    }
  }

  return (
    <BookingScreen
      title="Create delivery"
      backTo="/delivery/parcel"
      progressLabel="STEP 4 OF 6 · TIMING"
      progressSegments={2}
      actionArea={<Button onClick={validate}>Continue</Button>}
    >
      <section className="booking-page-title">
        <h1>Delivery time</h1>
        <p>Choose when we should pick up.</p>
      </section>

      <section className="delivery-timing-option">
        <Radio
          checked={data.timing === 'asap'}
          label="As soon as possible"
          name="timing"
          value="asap"
          onChange={() => update({ timing: 'asap' })}
        />
        <p>Pickup in about 35–45 minutes</p>
      </section>

      <section className="delivery-timing-option delivery-timing-option--selected">
        <Radio
          checked={data.timing === 'schedule'}
          label="Schedule a pickup"
          name="timing"
          value="schedule"
          onChange={() => update({ timing: 'schedule' })}
        />
        <p>Choose an available date and time</p>
      </section>

      <Dropdown
        label="Pickup date"
        value={data.pickupDate}
        options={['Today · June 18', 'Tomorrow · June 19']}
        onChange={() => undefined}
        onOpen={() => setModal('date')}
      />
      <Dropdown
        label="Pickup window"
        value={data.pickupWindow}
        options={['14:00–16:00', '16:00–18:00']}
        onChange={() => undefined}
        onOpen={() => setModal('date')}
      />

      {error ? <p className="delivery-validation">{error}</p> : null}

      {modal === 'date' ? (
        <SelectionModal
          title="Pickup date"
          description="Select a date to see available windows."
          options={[
            { label: 'Today · June 18' },
            { label: 'Tomorrow · June 19' },
          ]}
          onSelect={(label) => {
            update({ pickupDate: label })
            setModal(label === 'Today · June 18' ? 'today' : 'tomorrow')
          }}
          onClose={() => setModal(null)}
        />
      ) : null}

      {modal === 'today' ? (
        <SelectionModal
          title="Pickup windows · Today"
          description="Choose the time when the sender will be ready."
          options={[
            { label: '14:00–16:00' },
            { label: '16:00–18:00' },
            { label: 'Back to dates' },
          ]}
          showCancel={false}
          onSelect={(label) => {
            if (label === 'Back to dates') {
              setModal('date')
            } else {
              update({ pickupWindow: label })
              setModal(null)
            }
          }}
          onClose={() => setModal(null)}
        />
      ) : null}

      {modal === 'tomorrow' ? (
        <SelectionModal
          title="Pickup windows · Tomorrow"
          description="Choose the time when the sender will be ready."
          options={[
            { label: '09:00–11:00' },
            { label: '14:00–16:00' },
            { label: 'Back to dates' },
          ]}
          showCancel={false}
          onSelect={(label) => {
            if (label === 'Back to dates') {
              setModal('date')
            } else {
              update({ pickupWindow: label })
              setModal(null)
            }
          }}
          onClose={() => setModal(null)}
        />
      ) : null}
    </BookingScreen>
  )
}
