
import { useDispatch, useSelector } from 'react-redux'
import ProductCard from './components/productCard'
import { useEffect, useState } from 'react'
import { setPosts } from './features/productSlice';


const App = () => {


  const dispatch = useDispatch();
  const {posts,loading} = useSelector(state => state.product)
 const [page, setPage] = useState(1)
 const itemsPerPage = 6;
  const fetchPosts = async () =>{
    const res = await fetch("https://jsonplaceholder.typicode.com/posts")
    const data = await res.json();

    setTimeout(()=>{
      dispatch(setPosts(data))
    },1000)

  }

  fetchPosts()

 useEffect(()=>{

 },[])

 if(loading){
  return <h1>Loading...</h1>
 }



 const totalPage = Math.ceil(posts.length / itemsPerPage)

 const startIndex = (page - 1) * itemsPerPage;

 const currentProduct = posts.slice(startIndex,startIndex + itemsPerPage)

  

  

  return (
    <div className=' flex flex-wrap gap-7 pt-8 px-5 min-h-screen w-full bg-gray-200'>
        <div className='flex flex-wrap gap-7 pt-8 px-5'  >
          
          {
            currentProduct.slice(0,6).map((pro,i)=>{
              return <ProductCard key={i} pro={pro} />
            })
          }
            
        
        </div>
        <div className='flex gap-3 mt-6' >
            {
              Array.from({length: totalPage}, (_,i) =>(
                <button onClick={()=> setPage(i+1)} className={`px-4 py-2 rounded-full ${page === i+1 ? "bg-white font-bold" : "bg-white"}`} key={i} >
                  {i+1}
                </button>
              ))
            }


            <button onClick={()=> setPage(page+1)} disabled={page === totalPage}> &gt; &gt;</button>

          

            

            
        </div>
    </div>
  )
}

export default App