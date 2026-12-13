import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingScreen } from '../../components/delivery/BookingScreen'
import { SelectionModal } from '../../components/delivery/SelectionModal'
import { Button, InputField, SearchField } from '../../components/ui/Controls'
import { Modal } from '../../components/ui/Feedback'
import { useDelivery } from '../../state/delivery-context'
import './delivery.css'

type ModalKind = 'address' | 'invalid' | 'unit' | 'contact' | null

export function PickupAddressPage() {
  const navigate = useNavigate()
  const { data, update } = useDelivery()
  const [modal, setModal] = useState<ModalKind>(null)
  const [addressError, setAddressError] = useState('')

  const validate = () => {
    const error = data.pickupAddress.trim() ? '' : 'Enter a pickup address.'
    setAddressError(error)
    if (!error) {
      navigate('/delivery/dropoff')
    }
  }

  return (
    <BookingScreen
      title="Create delivery"
      backTo="/delivery/new"
      progressLabel="STEP 1 OF 6 · ADDRESS"
      progressSegments={1}
      actionArea={
        <Button onClick={validate}>Confirm pickup address</Button>
      }
    >
      <section className="booking-page-title">
        <h1>Pickup address</h1>
        <p>Where should we collect the parcel?</p>
      </section>

      <SearchField
        aria-label="Pickup address"
        value={data.pickupAddress}
        onClick={() => setModal('address')}
        onChange={(event) => {
          update({ pickupAddress: event.target.value })
          setAddressError('')
        }}
      />

      <div className="delivery-map">
        <img
          src="/assets/customer/pickup-map.svg"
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
        label="Unit or suite"
        value={data.pickupUnit}
        onClick={() => setModal('unit')}
        onChange={(event) => update({ pickupUnit: event.target.value })}
      />
      <InputField
        label="Pickup contact"
        value={data.pickupContact}
        onClick={() => setModal('contact')}
        onChange={(event) => update({ pickupContact: event.target.value })}
      />

      {addressError ? <p className="delivery-validation">{addressError}</p> : null}

      {modal === 'address' ? (
        <SelectionModal
          title="Pickup address"
          description="Pick a validated result or see the invalid-address state."
          options={[
            { label: '18 Willow Street', primary: true },
            { label: 'Test an invalid address' },
          ]}
          onSelect={(label) => {
            if (label === '18 Willow Street') {
              update({ pickupAddress: label })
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

      {modal === 'unit' ? (
        <SelectionModal
          title="Unit or suite"
          description="Choose a sample form value."
          options={[
            { label: 'Unit 2B · Use the side entrance' },
            { label: 'Unit 2B · Meet at front entrance' },
          ]}
          onSelect={(label) => {
            update({ pickupUnit: label })
            setModal(null)
          }}
          onClose={() => setModal(null)}
        />
      ) : null}

      {modal === 'contact' ? (
        <SelectionModal
          title="Pickup contact"
          description="Choose a sample form value."
          options={[
            { label: 'Maya Chen · (555) 010-0118' },
            { label: 'Maya Chen · (555) 010-0199' },
          ]}
          onSelect={(label) => {
            update({ pickupContact: label })
            setModal(null)
          }}
          onClose={() => setModal(null)}
        />
      ) : null}
    </BookingScreen>
  )
}
