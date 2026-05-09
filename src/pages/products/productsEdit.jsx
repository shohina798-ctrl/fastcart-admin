import { ArrowLeft, Bold, Check, FileInput, Italic, List, ListOrdered, Underline, X } from "lucide-react"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom"
import { getCategories } from "../../api/categoriesApi";
import { getBrands } from "../../api/brandsApi";
import AddColor from "../../components/products.jsx/addColor";
import Swipper from "../../swiper/swiper";
import { getProductById, putProduct } from "../../api/productApi";
import Switch from "../../ui/switch";
import Loader from "../../ui/loading";
import Error from "../../ui/error";

const ProductsEditPage = () => {
    let dispatch = useDispatch();
    const {id} = useParams()
    let {productId, loadingProductId, errorProductId} = useSelector(state => state.ProductSlice)
    useEffect(() => {
        document.querySelector("form").reset()
        dispatch(getProductById(id))
    }, [dispatch, id])
    
    let [base64, setBase64] = useState(null);
    const [file, setFile] = useState(null);
    const handleChange = (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;
        setFile(selectedFile);
        const reader = new FileReader();
        reader.onloadend = () => {
            setBase64(reader.result);
        };
        reader.readAsDataURL(selectedFile);
    };
    let {data, loading, error} = useSelector(state => state.CategoriesSlice);
    let {data : dataBrand, loading : loadingBrand, error: errorBrand} = useSelector(state => state.BrandsSlice);
    
    useEffect(() => {
        dispatch(getCategories())
    }, [dispatch])

    useEffect(() => {
        dispatch(getBrands())
    }, [dispatch])

    let navigate = useNavigate()
    let [fontBold, setFontBold] = useState("");
    let [fontItaly, setFontItaly] = useState("");
    let [fontUnderline, setFontUnderline] = useState("");
    let [colors, setColors] = useState(["#A0BCE0", "#E07575", "#6366F1", "#FFB71A", "#06A561", "#41434D", "#000000", "#ffffff", "#cfcfcf"]);
    let [colorsAddModal, setColorsModal] = useState(false);

    let [sizes, setSizes] = useState(JSON.parse(localStorage.getItem("sizes")) || ["S", "M", "L", "XL"])
    let [valueSize, setValueSize] = useState("S")
    
    let [tags, setTags] = useState(JSON.parse(localStorage.getItem("tags")) || ["T-Shirt", "Men Clothes", "Summer Collection"])
    let [valueTags, setValueTags] = useState("")
    
    let [weight, setWeight] = useState(JSON.parse(localStorage.getItem("weight")) || ["10", "20", "30", "40"])
    let [valueWeight, setValueWeight] = useState("10")

    localStorage.setItem("tags", JSON.stringify(tags));
    localStorage.setItem("sizes", JSON.stringify(sizes));
    localStorage.setItem("weight", JSON.stringify(weight));

    let [options, setOptions] = useState([""]);

    const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("Name", e.target.name.value);
    formData.append("Description", e.target.description.value);
    formData.append("Price", +e.target.price.value);
    formData.append("Quantity", +e.target.quantity.value);
    formData.append("CategoryId", +e.target.categoryId.value);
    formData.append("BrandId", +e.target.brandId.value);
    formData.append("Id", id);
    if (file) {
        formData.append("ImageUrl", file);
    }

    await dispatch(putProduct(formData));
    navigate('/products')
    let haveSize = sizes.find(el => el == valueSize)
    if (!haveSize)
        setSizes([...sizes, valueSize]);
    
    let haveWeight = sizes.find(el => el == valueSize)
    if(!haveWeight)
        setWeight([...weight, valueWeight]);
}

  return (
    <div className="mt-15 p-8">
        {loadingProductId && (
            <Loader/>
        )}
        {errorProductId && (
            <Error error={errorProductId}/>
        )}

      <form onSubmit={handleSubmit} encType="multipart/form-data" className={`${loadingProductId ? 'hidden' : 'block'}`}>
        <div className="flex justify-between">
            <b className="text-[24px] flex items-center gap-3"><ArrowLeft className="text-[#7E84A3]" onClick={() => navigate("/products")}/> Products / Edit new</b>
            <div className="flex gap-3">
                <button type="button" onClick={() => navigate('/products')} className="border-[#E2E8F0] border-1 text-blue-600 rounded-[4px] p-2 px-10">Cancel</button>
                <button type="submit" className="text-white bg-blue-600 rounded-[4px] p-2 px-10">Save</button>
            </div>
        </div>
        <div className="flex justify-between items-start">
            <div className="mt-8 w-[54%]">
                <div>
                    <b>Information</b>
                    <div className="flex gap-4 py-3">
                        <input type="text" placeholder="Product name" defaultValue={productId.name} name="name" required className="p-3 w-[60%] rounded-xl border-[#E5E5E5] border-1"/>
                        <input placeholder="Code" className="p-3 w-[39%] rounded-xl border-[#E5E5E5] border-1"/>
                    </div>
                </div>
                <div className="border-1 border-[#E5E5E5] rounded-xl flex flex-col items-start">
                    <div className="flex items-center gap-16 px-5 border-b-1 border-[#E5E5E5] w-full py-3">
                        <p>Normal</p>
                        <div className="flex gap-4">
                            <Bold className={`w-5 h-5 ${fontBold? 'stroke-[3]' : ''}`} onClick={() => setFontBold(fontBold? "" : "font-bold")}/>
                            <Italic className={`w-5 h-5 ${fontItaly? 'stroke-[3]' : ''}`} onClick={() => setFontItaly(fontItaly? "" : "italic")}/>
                            <Underline className={`w-5 h-5 ${fontUnderline? 'stroke-[3]' : ''}`} onClick={() => setFontUnderline(fontUnderline? "" : "underline")}/>
                            <Link className="w-5 h-5"/>
                            <ListOrdered className="w-5 h-5"/>
                            <List className="w-5 h-5"/>
                        </div>
                    </div>
                    <textarea defaultValue={productId.description} type="text" name="description" rows="6" placeholder="Description" className={`w-full p-5 ${fontBold} ${fontItaly} ${fontUnderline}`}/>
                </div>
                <div className="flex justify-between py-6">
                    <select defaultValue={productId.categoryId} required name="categoryId" className="p-3 rounded-xl border-1 border-[#E5E5E5] w-[56%]">
                        <option disabled value="">Categories</option>
                        {data.data?.map(elem => (
                            <option key={elem.id} value={elem.id}>{elem.name}</option>
                        )) }
                        {loading && (
                            <option disabled className="font-bold">...</option>
                        )}
                        {error && (
                            <option disabled className="text-red-600 text-center font-bold">ERROR</option>
                        )}
                    </select>
                    <select defaultValue={productId.brandName} required name="brandId" className="p-3 rounded-xl border-1 border-[#E5E5E5] w-[42%]">
                        <option disabled value="">Brands</option>
                        {dataBrand.data?.map(elem => (
                            <option key={elem.id} value={elem.name}>{elem.name}</option>
                        )) }
                        {loadingBrand && (
                            <option disabled className="font-bold">...</option>
                        )}
                        {errorBrand && (
                            <option disabled className="text-red-600 text-center font-bold">ERROR</option>
                        )}
                    </select>
                </div>
                <div>
                    <b>Price</b>
                    <div className="flex justify-between py-3">
                        <input defaultValue={productId.price} name="price" required className="p-3 rounded-xl border-1 border-[#E5E5E5] w-[32%]" type="number" placeholder="Product price"/>
                        <input className="p-3 rounded-xl border-1 border-[#E5E5E5] w-[32%]" type="number" placeholder="Discount"/>
                        <input defaultValue={productId.quantity} name="quantity" className="p-3 rounded-xl border-1 border-[#E5E5E5] w-[32%]" type="number" placeholder="Count"/>
                    </div>
                    <div className="flex items-center gap-3">
                        <Switch className="mt-2"/>
                        <p>Add tax for this product</p>
                    </div>
                    <div className="p-3 rounded-xl border-1 border-[#E5E5E5] flex justify-between items-center my-15">
                        <div>
                            <b>Different Options</b>
                            <p>This product has multiple options</p>
                        </div>
                        <Switch className="mt-2"/>
                    </div>
                </div>
                <div>
                    <b>Options</b>
                    <div className="my-3 flex justify-between items-start"> 
                        <label className="w-[49%] px-2 border-1 rounded-xl border-[#E5E5E5] p-2 flex flex-col">
                            Option 1
                            <input required onInput={(e) => setValueSize(e.target.value)} value={valueSize} placeholder="Size" className="pl-5 py-1 my-1"/>
                        </label>
                        <label className="w-[49%] px-2 border-1 rounded-xl border-[#E5E5E5] p-2 flex flex-col">
                            Value
                            <div className="flex gap-3 my-1 flex-wrap">
                                {sizes.map((size, ind) => (
                                    <p onClick={() => setValueSize(size)} key={ind} className="flex gap-2 py-1 px-3 w-fit rounded-xl text-[#7E84A3] bg-[#E6E9F4]">{size}<X onClick={() => setSizes(sizes.filter((t, i) => (i != ind)))}/></p>
                                ))}
                            </div>
                        </label>
                    </div>
                    <div className="my-3 flex justify-between items-start"> 
                        <label className="w-[49%] px-2 border-1 rounded-xl border-[#E5E5E5] p-2 flex flex-col">
                            Option 2
                            <input type="number" required onInput={(e) => setValueWeight(e.target.value)} value={valueWeight} placeholder="Weight" className="pl-5 py-1 my-1"/>
                        </label>
                        <label className="w-[49%] px-2 border-1 rounded-xl border-[#E5E5E5] p-2 flex flex-col">
                            Value
                            <div className="flex gap-3 my-1 flex-wrap">
                                {weight.map((weighT, ind) => (
                                    <p onClick={() => setValueWeight(weighT)} key={ind} className="flex gap-2 py-1 px-3 w-fit rounded-xl text-[#7E84A3] bg-[#E6E9F4]">{weighT}<X onClick={() => setWeight(weight.filter((t, i) => (i != ind)))}/></p>
                                ))}
                            </div>
                        </label>
                    </div>
                    <div>
                        {options.map((elem, ind) => (
                                <div key={elem} className="flex justify-between my-2">
                                    <input placeholder={`Option ${ind + 3}`} className="w-[49%] pl-5 py-2 border-1 rounded-xl border-[#E5E5E5]"/>
                                    <input placeholder="Value" className="w-[49%] pl-5 py-2 border-1 rounded-xl border-[#E5E5E5]"/>
                                </div>
                            ))
                        }
                    </div>
                </div>
                <button onClick={() => {setOptions([...options, ""]); console.log(options)}} type="button" className="text-blue-600 mt-3 font-medium">+ Add more</button>
            </div>
            <div className="w-[44%] mt-5">
                <div className="p-3 rounded-xl border-1 border-[#E5E5E5]">
                    <div className="flex justify-between items-center">
                        <b>Colour</b>
                        <p onClick={() => setColorsModal(!colorsAddModal)} className="text-blue-600 flex items-center gap-2"><Check className="w-5 h-5"/>Create new</p>
                    </div>
                    <div className="flex gap-2 py-2">
                        <Swipper colors={colors}/>
                    </div>                       
                </div>
                <div className="p-3 rounded-xl border-1 border-[#E5E5E5] my-5">
                    <b>Tags</b>
                    <div className="flex items-center justify-between my-3">
                        <input onInput={(e) => setValueTags(e.target.value)} value={valueTags} placeholder="Tags name" className="p-3 rounded-xl border-1 border-[#E5E5E5] w-[88%]"/>
                        <Check onClick={() => {setTags([...tags, valueTags])}} className="text-[#2563EB] border-[#2563EB] border-1 w-12 h-12 rounded-xl p-2"/>
                    </div>                    
                    <div className="flex gap-3 my-1 flex-wrap">
                        {tags.map((tag, ind) => (
                            <p onClick={() => setValueTags(tag)} key={ind} className="flex gap-2 py-1 px-3 w-fit rounded-xl text-[#7E84A3] bg-[#E6E9F4]">{tag}<X onClick={() => {setTags(tags.filter((t, i) => (i != ind))); console.log(tags.filter((t, i) => (i != ind))) }}/></p>
                        ))}
                    </div>
                </div>
                <div className="my-5">
                    <b>Images</b>
                    <div className="p-5 my-3 border-[#A1A7C4] border-2 border-dashed rounded-xl flex justify-center flex-col items-center gap-4">
                        {base64 && (
                            <img src={base64} alt="" className='w-30 h-30 rounded-2xl flex m-auto'/>
                        )}
                        <div className={`bg-[#E5E7EB] rounded-[50%] w-16 h-16 flex items-center justify-center ${base64 ? 'hidden' : 'block'}`}>
                            <FileInput className="w-10 h-10"/>
                        </div>
                        <input key={base64 ? "hasFile" : "noFile"} id="file" type="file" onChange={(e) => handleChange(e)} className={`${base64 ? 'hidden' : 'block'}`}/>
                        <div className="flex justify-end w-full">
                        <p onClick={() => setBase64(null)} className={`${base64 ? 'block' : 'hidden'} text-red-600 p-3 rounded-xl border-1 border-[#E5E5E5]`}>Remove file</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        {colorsAddModal && (
            <AddColor colors={colors} setColorsModal={setColorsModal} setColors={setColors}/>
        )}
      </form>
    </div>
  )
}

export default ProductsEditPage
