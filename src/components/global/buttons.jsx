const Buttons = ({funcState, text, actionFunc}) => {
  return (
    <div className="flex justify-end gap-3">
        <button type="button" onClick={() => funcState(null)} className="p-2 w-[30%] border-2 border-[#E2E8F0] rounded-xl text-blue-600">Cancel</button>
        <button onClick={() => actionFunc()} type = "submit" className="p-2 w-[30%] rounded-xl bg-blue-600 text-white">{text}</button>
    </div>
  )
}

export default Buttons
