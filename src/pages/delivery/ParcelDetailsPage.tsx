import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingScreen } from '../../components/delivery/BookingScreen'
import { SelectionModal } from '../../components/delivery/SelectionModal'
import { Button, Dropdown, InputField } from '../../components/ui/Controls'
import { useDelivery } from '../../state/delivery-context'
import './delivery.css'

type ModalKind = 'category' | 'weight' | 'package' | 'instructions' | null

export function ParcelDetailsPage() {
  const navigate = useNavigate()
  const { data, update } = useDelivery()
  const [modal, setModal] = useState<ModalKind>(null)
  const [error, setError] = useState('')

  const validate = () => {
    const nextError =
      data.parcelCategory && data.weight && data.packageSize
        ? ''
        : 'Complete the parcel details.'
    setError(nextError)
    if (!nextError) {
      navigate('/delivery/time')
    }
  }

  return (
    <BookingScreen
      title="Create delivery"
      backTo="/delivery/dropoff"
      progressLabel="STEP 3 OF 6 · PARCEL"
      progressSegments={2}
      actionArea={<Button onClick={validate}>Continue</Button>}
    >
      <section className="booking-page-title">
        <h1>Parcel details</h1>
        <p>Tell us what the courier will collect.</p>
      </section>

      <Dropdown
        label="Parcel category"
        value={data.parcelCategory}
        options={['Books & documents', 'Clothing', 'Small electronics']}
        onChange={() => undefined}
        onOpen={() => setModal('category')}
      />
      <InputField
        label="Weight"
        value={data.weight}
        onClick={() => setModal('weight')}
        onChange={(event) => update({ weight: event.target.value })}
      />
      <Dropdown
        label="Package size"
        value={data.packageSize}
        options={['Small', 'Medium', 'Large']}
        onChange={() => undefined}
        onOpen={() => setModal('package')}
      />
      <InputField
        label="Special instructions"
        value={data.specialInstructions}
        helperText="Optional"
        onClick={() => setModal('instructions')}
        onChange={(event) => update({ specialInstructions: event.target.value })}
      />

      {error ? <p className="delivery-validation">{error}</p> : null}

      {modal === 'category' ? (
        <SelectionModal
          title="Parcel category"
          description="Choose the category that best describes your parcel."
          options={[
            {
              label: 'Books & documents',
              selected: data.parcelCategory === 'Books & documents',
            },
            { label: 'Clothing' },
            { label: 'Small electronics' },
            { label: 'Add to order', primary: true },
          ]}
          onSelect={(label) => {
            if (label !== 'Add to order') {
              update({ parcelCategory: label })
            }
            setModal(null)
          }}
          onClose={() => setModal(null)}
        />
      ) : null}

      {modal === 'weight' ? (
        <SelectionModal
          title="Parcel weight"
          description="Select an example weight in kilograms."
          options={[{ label: '0.5 kg' }, { label: '1.2 kg' }, { label: '2 kg' }]}
          onSelect={(label) => {
            update({ weight: label })
            setModal(null)
          }}
          onClose={() => setModal(null)}
        />
      ) : null}

      {modal === 'package' ? (
        <SelectionModal
          title="Package size"
          description="Choose a package size for the courier."
          options={[{ label: 'Small' }, { label: 'Medium' }, { label: 'Large' }]}
          onSelect={(label) => {
            const value =
              label === 'Small'
                ? 'Small · Fits in a courier bag'
                : label === 'Medium'
                  ? 'Medium · Fits in a backpack'
                  : 'Large · Needs extra room'
            update({ packageSize: value })
            setModal(null)
          }}
          onClose={() => setModal(null)}
        />
      ) : null}

      {modal === 'instructions' ? (
        <SelectionModal
          title="Special instructions"
          description="Choose a sample handling note."
          options={[
            { label: 'Keep dry · Do not bend' },
            { label: 'Handle with care' },
            { label: 'No special instructions' },
          ]}
          onSelect={(label) => {
            update({ specialInstructions: label })
            setModal(null)
          }}
          onClose={() => setModal(null)}
        />
      ) : null}
    </BookingScreen>
  )
}
