import { useState } from 'react'
import type { InterviewTurn } from '../../lib/types.ts'
import { Indo } from '../../ui/Indo.tsx'
import { useAudio } from '../audio/AudioProvider.tsx'
import { SpeakButtons } from '../audio/SpeakButtons.tsx'

/** 逐個來回：自己開口問 → 對照示範 → 聽回答 → 才看文字。 */
export function Interview({ turns }: { turns: InterviewTurn[] }) {
  const [reached, setReached] = useState(0)
  return (
    <ol className="interview">
      {turns.slice(0, reached + 1).map((turn, i) => (
        <Turn key={i} turn={turn} number={i + 1} onDone={() => setReached(Math.max(reached, i + 1))} />
      ))}
    </ol>
  )
}

function Turn({ turn, number, onDone }: { turn: InterviewTurn; number: number; onDone: () => void }) {
  const { play, canPlay } = useAudio()
  const [stage, setStage] = useState<'think' | 'heard' | 'read'>('think')
  const { cue, ask, reply } = turn
  const audible = canPlay({ text: reply.id, audioFile: reply.audioFile })

  const showAsk = async () => {
    setStage(audible ? 'heard' : 'read')
    if (!audible) onDone()
    // 離開了這一頁或按了其他喇叭，就不再播回答，免得聲音跑到下一題。
    if (!(await play({ text: ask.id, audioFile: ask.audioFile }))) return
    await play({ text: reply.id, audioFile: reply.audioFile })
  }
  return (
    <li>
      <p className="cue">{number}. {cue}</p>
      {stage === 'think' ? (
        <button type="button" className="button button-quiet" onClick={() => void showAsk()}>
          我問了，看示範並聽回答
        </button>
      ) : (
        <>
          <div className="turn">
            <Indo text={ask.id} />
            <SpeakButtons text={ask.id} audioFile={ask.audioFile} />
            <p className="translation">{ask.yue}</p>
          </div>
          <div className="turn turn-reply">
            {stage === 'read' ? (
              <>
                <Indo text={reply.id} />
                <SpeakButtons text={reply.id} audioFile={reply.audioFile} />
                <p className="translation">{reply.yue}</p>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setStage('read')
                    onDone()
                  }}
                >
                  顯示回答的文字
                </button>
                <SpeakButtons text={reply.id} audioFile={reply.audioFile} />
              </>
            )}
          </div>
        </>
      )}
    </li>
  )
}
