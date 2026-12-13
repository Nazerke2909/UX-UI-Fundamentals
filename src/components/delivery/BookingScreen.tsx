import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { MobileShell } from '../mobile/MobileShell'
import { TopAppBar } from '../mobile/TopAppBar'
import { ProgressIndicator } from '../ui/Controls'
import { BackButton } from './BackButton'
import './BookingScreen.css'

type BookingScreenProps = {
  title: string
  progressLabel?: string
  progressSegments?: number
  actionArea?: ReactNode
  children: ReactNode
  backTo?: string
}

export function BookingScreen({
  title,
  progressLabel,
  progressSegments,
  actionArea,
  children,
  backTo,
}: BookingScreenProps) {
  const navigate = useNavigate()

  return (
    <MobileShell
      topBar={
        <TopAppBar
          title={title}
          leading={
            <BackButton onClick={() => (backTo ? navigate(backTo) : navigate(-1))} />
          }
        />
      }
      actionArea={actionArea ? <div className="booking-actions">{actionArea}</div> : undefined}
      contentClassName="booking-screen"
    >
      <div className="booking-screen__content">
        {progressLabel ? (
          <ProgressIndicator
            label={progressLabel}
            completedSegments={progressSegments ?? 1}
          />
        ) : null}
        {children}
      </div>
    </MobileShell>
  )
}
