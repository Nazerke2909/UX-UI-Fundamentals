import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingScreen } from '../../components/delivery/BookingScreen'
import { SelectionModal } from '../../components/delivery/SelectionModal'
import { Button, InputField, SearchField } from '../../components/ui/Controls'
import { Modal } from '../../components/ui/Feedback'
import { useDelivery } from '../../state/delivery-context'
import './delivery.css'

type ModalKind = 'address' | 'invalid' | 'instructions' | 'contact' | null

export function DeliveryAddressPage() {
  const navigate = useNavigate()
  const { data, update } = useDelivery()
  const [modal, setModal] = useState<ModalKind>(null)
  const [addressError, setAddressError] = useState('')

  const validate = () => {
    const error = data.deliveryAddress.trim() ? '' : 'Enter a delivery address.'
    setAddressError(error)
    if (!error) {
      navigate('/delivery/parcel')
    }
  }

  return (
    <BookingScreen
      title="Create delivery"
      backTo="/delivery/pickup"
      progressLabel="STEP 2 OF 6 · ADDRESS"
      progressSegments={1}
      actionArea={
        <Button onClick={validate}>Confirm delivery address</Button>
      }
    >
      <section className="booking-page-title">
        <h1>Delivery address</h1>
        <p>Where should the parcel go?</p>
      </section>

      <SearchField
        aria-label="Delivery address"
        value={data.deliveryAddress}
        onClick={() => setModal('address')}
        onChange={(event) => {
          update({ deliveryAddress: event.target.value })
          setAddressError('')
        }}
      />

      <div className="delivery-map">
        <img
          src="/assets/customer/delivery-map.svg"
          width="350"
          height="126"
          alt=""
        />
        <span className="delivery-map__label delivery-map__label--one">Willow St</span>
        <span className="delivery-map__label delivery-map__label--two">Market Ave</span>
        <span className="delivery-map__label delivery-map__label--three">Oak Park</span>
        <span className="delivery-map__label delivery-map__label--four">Demo map</span>
      </div>

      <InputField
        label="Drop-off instructions"
        value={data.dropoffInstructions}
        onClick={() => setModal('instructions')}
        onChange={(event) => update({ dropoffInstructions: event.target.value })}
      />
      <InputField
        label="Recipient contact"
        value={data.recipientContact}
        onClick={() => setModal('contact')}
        onChange={(event) => update({ recipientContact: event.target.value })}
      />

      {addressError ? <p className="delivery-validation">{addressError}</p> : null}

      {modal === 'address' ? (
        <SelectionModal
          title="Delivery address"
          description="Pick a validated result or see the invalid-address state."
          options={[
            { label: '52 Market Avenue', primary: true },
            { label: 'Test an invalid address' },
          ]}
          onSelect={(label) => {
            if (label === '52 Market Avenue') {
              update({ deliveryAddress: label })
              setAddressError('')
              setModal(null)
            } else {
              setModal('invalid')
            }
          }}
          onClose={() => setModal(null)}
        />
      ) : null}

      {modal === 'invalid' ? (
        <Modal
          title="Invalid address"
          description="The sample address could not be verified. Select a confirmed address to continue."
          onClose={() => setModal(null)}
        >
          <Button onClick={() => setModal('address')}>Back to address</Button>
        </Modal>
      ) : null}

      {modal === 'instructions' ? (
        <SelectionModal
          title="Drop-off instructions"
          description="Choose a sample form value."
          options={[
            { label: 'Leave with reception only' },
            { label: 'Hand to recipient at reception' },
          ]}
          onSelect={(label) => {
            update({ dropoffInstructions: label })
            setModal(null)
          }}
          onClose={() => setModal(null)}
        />
      ) : null}

      {modal === 'contact' ? (
        <SelectionModal
          title="Recipient contact"
          description="Choose a sample form value."
          options={[
            { label: 'Jordan Lee · (555) 010-0152' },
            { label: 'Jordan Lee · (555) 010-0154' },
          ]}
          onSelect={(label) => {
            update({ recipientContact: label })
            setModal(null)
          }}
          onClose={() => setModal(null)}
        />
      ) : null}
    </BookingScreen>
  )
}
