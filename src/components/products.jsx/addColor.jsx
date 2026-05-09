import { X } from 'lucide-react'
import { useState } from 'react'

const AddColor = ({setColors, setColorsModal, colors}) => {
  let [colorText, setColorText] = useState("#000000")
  return (
    <div className='flex justify-center'>
      <div className='fixed top-1/3 p-5 bg-white rounded-xl shadow-2xl w-1/3'>
        <div className='flex justify-between items-center'>
          <b>New color</b>
          <X onClick={() => setColorsModal(false)} className='text-[#7E84A3]'/>
        </div>
        <div className='flex items-center justify-between py-3'>
          <input placeholder='Color name' className='p-3 rounded-xl border-1 border-[#E5E5E5] w-[68%]'/>
          <div className='flex items-center gap-4 pr-5 border-1 border-[#E5E5E5] p-2 rounded-xl'>
            <input onChange={(e) => setColorText(e.target.value)} type="color" className='w-8 h-8 border-0 rounded-2xl'/>
            <p>{colorText}</p>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button type='button' onClick={() => setColorsModal(false)} className="p-2 w-[30%] border-2 border-[#E2E8F0] rounded-xl text-blue-600">Cancel</button>
          <button onClick={() => {setColors([...colors, colorText]); setColorsModal(false)}} type='button' className="p-2 w-[30%] rounded-xl bg-blue-600 text-white">Create</button>
        </div>
      </div>
    </div>
  )
}

export default AddColor
