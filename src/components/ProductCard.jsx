import { useDispatch } from "react-redux";
import { removePost } from "../features/productSlice";


const ProductCard = ({pro}) => {

     const dispatch = useDispatch();
    
    

  return (
    <div className='h-90 w-65 rounded-md bg-white relative'>

        
        <button className="absolute top-3 right-5" onClick={()=> dispatch(removePost(pro.id))}>❌</button>

        <h1 className='text-xl px-5 pt-7 ' >{pro.title.split(" ").length > 7 ? pro.title.split("").slice(0,7).join("") + "...": pro.title}</h1>
        <p className='text-md px-5 pt-5'>{pro.body.split(" ").length > 15 ? pro.body.split("").slice(0,15).join("") + "...": pro.body}</p>
        
        


        
    </div>
  )
}

export default ProductCard