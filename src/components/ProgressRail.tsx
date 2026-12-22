import { pad2 } from '../data/products'

type Props = { index: number; total: number }

export default function ProgressRail({ index, total }: Props) {
  const ratio = total > 1 ? index / (total - 1) : 0
  return (
    <div className="progress" aria-hidden="true">
      <span className="progress-num">{pad2(index + 1)}</span>
      <span className="progress-line">
        <span className="progress-fill" style={{ height: `${ratio * 100}%` }} />
      </span>
      <span className="progress-num">{pad2(total)}</span>
    </div>
  )
}
