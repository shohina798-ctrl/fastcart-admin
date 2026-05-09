import { FileInput, Trash } from "lucide-react";
import { useState } from "react";
import phoneImg from '/phone.png';
import frame from '/Frame.png';
const Banners = () => {
      let [base64, setBase64] = useState(null);
      let [base64_2, setBase64_2] = useState(null);
      const [file, setFile] = useState(null);
      const [file2, setFile2] = useState(null);
      const handleChange = (e, stateFunc, baseState) => {
          const selectedFile = e.target.files[0];
          if (!selectedFile) return;
          stateFunc(selectedFile);
          const reader = new FileReader();
          reader.onloadend = () => {
              baseState(reader.result);
          };
          reader.readAsDataURL(selectedFile);
      };
      let data = [
        {
          id: 1,
          img: phoneImg,
          name: "Healthcare_Erbology.png"
        },
        {
          id: 2,
          img: phoneImg,
          name: "Healthcare_Erbology.png"
        },
        {
          id: 3,
          img: phoneImg,
          name: "Healthcare_Erbology.png"
        },
      ]
      let data2 = [
        {
          id: 1,
          img: frame,
          name: "Healthcare_Erbology.png"
        }
      ]
  return (
    <div>
      <div className="flex justify-between">
        <div className="w-[49%]">
          <b className="text-[20px]">Main sliders</b>
          <div className="p-5 my-3 border-[#A1A7C4] border-2 border-dashed rounded-xl flex justify-center flex-col items-center gap-4">
              {base64 && (
                  <img src={base64} alt="" className='w-30 h-30 rounded-2xl flex m-auto'/>
              )}
              <div className={`bg-[#E5E7EB] rounded-[50%] w-16 h-16 flex items-center justify-center ${base64 ? 'hidden' : 'block'}`}>
                  <FileInput className="w-10 h-10"/>
              </div>
              <input key={base64 ? "hasFile" : "noFile"}  name="imageUrl" id="file" type="file" onChange={(e) => handleChange(e, setFile, setBase64)} className={`${base64 ? 'hidden' : 'block'}`}/>
              <div className="flex justify-end w-full">
              <p onClick={() => setBase64(null)} className={`${base64 ? 'block' : 'hidden'} text-red-600 p-3 rounded-xl border-1 border-[#E5E5E5]`}>Remove file</p>
              </div>
          </div>
          <table className="w-full">
              <thead>
                <tr className="text-[#5A607F] bg-[#F5F5F5] flex justify-between px-5 py-2 rounded-t-2xl">
                  <th className="w-[25%] text-left">Image</th>
                  <th className="w-[60%] text-left">File name</th>
                  <th className="w-[15%]">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map((elem, ind) => (
                  <tr key={elem.id} className={`flex justify-between items-center px-5 py-2 border-x-1 border-[#D9E1EC] ${ind == data.length-1  ? 'border-b-1 rounded-b-2xl' : ''}`}>
                    <td className="w-[25%] m-auto"><img className="rounded-xl bg-black pt-3" src = {elem.img}/></td>
                    <td className="w-[60%]">{elem.name}</td>
                    <td className="w-[15%] flex justify-center text-[#7E84A3]"><Trash/></td>
                  </tr>
                ))}
              </tbody>
          </table>
          <div className="p-4 border-[#E5E5E5] rounded-xl mt-4 border-1 flex flex-col gap-2 items-end">
            <legend className="flex flex-col text-[#737373] border-1 border-[#E5E5E5] p-3 rounded-xl w-full">
              Subtitle
              <input className="text-black px-5 py-1" defaultValue="Enhance Your Music Experience" placeholder="Subtitle"/>
            </legend>
            <legend className="flex flex-col text-[#737373] border-1 border-[#E5E5E5] p-3 rounded-xl w-full">
              Title
              <input className="text-black px-5 py-1" defaultValue="Enhance Your Music Experience" placeholder="Title"/>
            </legend>
            <button className="text-white p-2 px-10 rounded-xl bg-blue-600">Save</button>
          </div>
        </div>
        <div className="w-[49%]">
          <b className="text-[20px]">Banner</b>
          <div className="p-5 my-3 border-[#A1A7C4] border-2 border-dashed rounded-xl flex justify-center flex-col items-center gap-4">
              {base64_2 && (
                  <img src={base64_2} alt="" className='w-30 h-30 rounded-2xl flex m-auto'/>
              )}
              <div className={`bg-[#E5E7EB] rounded-[50%] w-16 h-16 flex items-center justify-center ${base64_2 ? 'hidden' : 'block'}`}>
                  <FileInput className="w-10 h-10"/>
              </div>
              <input key={base64_2 ? "hasFile" : "noFile"}  name="imageUrl" id="file" type="file" onChange={(e) => handleChange(e, setFile2, setBase64_2)} className={`${base64_2 ? 'hidden' : 'block'}`}/>
              <div className="flex justify-end w-full">
              <p onClick={() => setBase64_2(null)} className={`${base64_2 ? 'block' : 'hidden'} text-red-600 p-3 rounded-xl border-1 border-[#E5E5E5]`}>Remove file</p>
              </div>
          </div>
          <table className="w-full">
              <thead>
                <tr className="text-[#5A607F] bg-[#F5F5F5] flex justify-between px-5 py-2 rounded-t-2xl">
                  <th className="w-[25%] text-left">Image</th>
                  <th className="w-[60%] text-left">File name</th>
                  <th className="w-[15%]">Action</th>
                </tr>
              </thead>
              <tbody>
                {data2.map((elem, ind) => (
                  <tr key={elem.id} className={`flex justify-between items-center px-5 py-2 border-x-1 border-[#D9E1EC] ${ind == data.length-1  ? 'border-b-1 rounded-b-2xl' : ''}`}>
                    <td className="w-[25%] m-auto"><img className="rounded-xl bg-black pt-3" src = {elem.img}/></td>
                    <td className="w-[60%]">{elem.name}</td>
                    <td className="w-[15%] flex justify-center text-[#7E84A3]"><Trash/></td>
                  </tr>
                ))}
              </tbody>
          </table>
          <div className="p-4 border-[#E5E5E5] rounded-xl mt-4 border-1 flex flex-col gap-2 items-end">
            <select className="text-[#737373] border-1 border-[#E5E5E5] p-3 rounded-xl w-full">
              <option disabled>Categories</option>
            </select>
            <input defaultValue="05d/23h/59m/35s" type="month" className="text-[#737373] border-1 border-[#E5E5E5] p-3 rounded-xl w-full" defaultValue="Enhance Your Music Experience" placeholder="Subtitle"/>
            <legend className="flex flex-col text-[#737373] border-1 border-[#E5E5E5] p-3 rounded-xl w-full">
              Title
              <input className="text-black px-5 py-1" defaultValue="Enhance Your Music Experience" placeholder="Title"/>
            </legend>
            <button className="text-white p-2 px-10 rounded-xl bg-blue-600">Save</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Banners
