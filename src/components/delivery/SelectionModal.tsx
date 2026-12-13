import { Button } from '../ui/Controls'
import { Modal } from '../ui/Feedback'

type SelectionOption = {
  label: string
  primary?: boolean
  selected?: boolean
}

type SelectionModalProps = {
  title: string
  description: string
  options: SelectionOption[]
  onSelect: (label: string) => void
  onClose: () => void
  showCancel?: boolean
}

export function SelectionModal({
  title,
  description,
  options,
  onSelect,
  onClose,
  showCancel = true,
}: SelectionModalProps) {
  return (
    <Modal title={title} description={description} onClose={onClose}>
      {options.map((option) => (
        <Button
          key={option.label}
          variant={option.primary ? 'primary' : 'secondary'}
          className={option.selected ? 'ui-button--selected' : ''}
          onClick={() => onSelect(option.label)}
        >
          {option.label}
        </Button>
      ))}
      {showCancel ? (
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
      ) : null}
    </Modal>
  )
}
