/** 內容裏的解說：空行分段。 */
export const Prose = ({ text }: { text: string }) => (
  <div className="prose">
    {text.split(/\n{2,}/).map((p, i) => (
      <p key={i}>{p}</p>
    ))}
  </div>
)
