export const Button = ({valueText, col = 'bg-blue-700', textCol = 'white', pVal = '4', onClick, type, disabled}) => {
  return (
    <button onClick={onClick} className={`pl-${pVal} pr-${pVal} h-10 rounded-2xl ${col} text-${textCol} type=${type} disabled=${disabled}`}>
        {valueText}
    </button>
  )
}
