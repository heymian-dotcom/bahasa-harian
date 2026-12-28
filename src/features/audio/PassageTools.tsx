import { Icon } from '../../ui/Icon.tsx'

type Props = {
  available: boolean
  playing: boolean
  onToggle: () => void
  showYue: boolean
  onShowYue: (show: boolean) => void
}

/** 對話和新聞共用：全部播放、顯示翻譯。 */
export function PassageTools({ available, playing, onToggle, showYue, onShowYue }: Props) {
  return (
    <div className="dialogue-tools">
      {available && (
        <button type="button" className="button button-quiet" onClick={onToggle}>
          <Icon name={playing ? 'stop' : 'play'} />
          {playing ? '停止' : '全部播放'}
        </button>
      )}
      <button
        type="button"
        className="button button-quiet"
        aria-pressed={showYue}
        onClick={() => onShowYue(!showYue)}
      >
        {showYue ? '收起翻譯' : '顯示翻譯'}
      </button>
    </div>
  )
}
