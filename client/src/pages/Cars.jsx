// import React, { useEffect, useState } from 'react'
// import Title from '../components/Title'
// import { assets, dummyCarData } from '../assets/assets'
// import CarCard from '../components/CarCard' 
// import { useSearchParams } from 'react-router-dom'
// import { useAppContext } from '../context/AppContext'
// import toast from 'react-hot-toast'
// import {motion} from 'motion/react'

// const Car= () => {

//   //getting search params from url
//   const [searchParams]=useSearchParams();
//   const pickupLocation=searchParams.get('pickupLocation')
//   const pickupDate=searchParams.get('pickupDate')
//   const returnDate=searchParams.get('returnDate')

//   const {cars,axios}=useAppContext();
//   const [input, setInput] = useState(''); 
//   const isSearchData=pickupLocation && pickupDate && returnDate;

//   const [filteredCars, setFilteredCars] = useState([]);




//   const applyFilter=async ()=>{
//     if(input === ''){
//       setFilteredCars(cars);
//       return null;
//     }

//     const filtered=cars.slice().filter((car)=>{
//       return car.brand.toLowerCase().includes(input.toLowerCase())
//       || car.model.toLowerCase().includes(input.toLowerCase())
//       || car.category.toLowerCase().includes(input.toLowerCase())
//       || car.transmission.toLowerCase().includes(input.toLowerCase())  
//     })
//     setFilteredCars(filtered)
//   }

//   const searchCarAvailability=async ()=>{
//     const {data}=await axios.get('/api/bookings/check-availablity',
//       {location:pickupLocation,pickupDate,returnDate});
//       if(data.success){
//         setFilteredCars(data.availableCars);
//         if(data.availableCars.length === 0){
//           toast('No cars available')
//         }
//         return  null;
//       }  
//   }


//   useEffect(()=>{
//     isSearchData && searchCarAvailability()
//   },[])


//   useEffect(()=>{
//     cars.length >0 && !isSearchData && applyFilter()  
//   },[])


//   return (
//     <div>
//       <motion.div 
//       initial={{opacity:0,y:30}}
//       animate={{opacity:1,y:0}}
//       transition={{duration:0.6,ease:'easeOut'}}
//       className='flex flex-col items-center py-20 bg-gray-100 max-md:px-4'>
//         <Title
//           title='Available Cars'
//           subTitle='Browse our selection of premium vehicles available for your next adventure'
//         />

//         <motion.div
//         initial={{opacity:0,y:20}}
//         animate={{opacity:1,y:0}}
//         transition={{delay:0.3,duration:0.5}}

//         className='flex items-center bg-white px-4 mt-6 max-w-[560px] w-full h-12 rounded-full shadow'>
//           <img src={assets.search_icon} alt="" className='w-5 h-5 mr-2' />
//           <input
//             onChange={(e) => setInput(e.target.value)}  
//             value={input}
//             type="text"
//             placeholder='Search by make, model, or features'
//             className='w-full h-full outline-none text-gray-500'
//           />
//           <img src={assets.filter_icon} alt="" className='w-5 h-5 ml-2' />
//         </motion.div>
//       </motion.div>

//       <motion.div
      
//       initial={{opacity:0}}
//       animate={{opacity:1}}
//       transition={{delay:0.6,duration:0.5}}
//       className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
//         <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>Showing {filteredCars.length} Cars</p>

//         <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
//           {filteredCars.map((car, index) => (
//             <motion.div
//             initial={{opacity:1,y:20}}
//             animate={{opacity:1,y:0}}
//             transition={{delay: 0.1 * index,duration:0.4}}
//             key={index}>
//               <CarCard car={car} />
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>
//     </div>
//   )
// }

// export default Car;



import React, { useEffect, useState } from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import CarCard from '../components/CarCard'
import { useSearchParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'

const Cars = () => {
  // ✅ Search params
  const [searchParams] = useSearchParams()
  const pickupLocation = searchParams.get('pickupLocation')
  const pickupDate = searchParams.get('pickupDate')
  const returnDate = searchParams.get('returnDate')
  const isSearchData = pickupLocation && pickupDate && returnDate

  // ✅ Context
  const { axios } = useAppContext()

  // ✅ States
  const [cars, setCars] = useState([])
  const [filteredCars, setFilteredCars] = useState([])
  const [input, setInput] = useState('')

  // ✅ Fetch available cars from backend
  const fetchCars = async () => {
    try {
      const { data } = await axios.get('/api/user/cars')
      if (data.success) {
        setCars(data.cars)
        setFilteredCars(data.cars)
      } else {
        toast.error(data.message)
      }
    } catch (err) {
      console.error(err)
      toast.error('Failed to load cars')
    }
  }

  // ✅ Search availability if search params exist
  const searchCarAvailability = async () => {
    try {
      const { data } = await axios.get('/api/bookings/check-availablity', {
        params: { location: pickupLocation, pickupDate, returnDate },
      })
      if (data.success) {
        setFilteredCars(data.availableCars)
        if (data.availableCars.length === 0) toast('No cars available')
      }
    } catch (err) {
      toast.error('Error checking availability')
    }
  }

  // ✅ Apply text filter
  const applyFilter = () => {
    if (input === '') {
      setFilteredCars(cars)
      return
    }
    const filtered = cars.filter(
      (car) =>
        car.brand.toLowerCase().includes(input.toLowerCase()) ||
        car.model.toLowerCase().includes(input.toLowerCase()) ||
        car.category.toLowerCase().includes(input.toLowerCase()) ||
        car.transmission.toLowerCase().includes(input.toLowerCase())
    )
    setFilteredCars(filtered)
  }

  // ✅ Load data
  useEffect(() => {
    if (isSearchData) searchCarAvailability()
    else fetchCars()
  }, [])

  // ✅ Apply filter when input changes
  useEffect(() => {
    applyFilter()
  }, [input])

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className='flex flex-col items-center py-20 bg-gray-100 max-md:px-4'
      >
        <Title
          title='Available Cars'
          subTitle='Browse our selection of premium vehicles available for your next adventure'
        />

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className='flex items-center bg-white px-4 mt-6 max-w-[560px] w-full h-12 rounded-full shadow'
        >
          <img src={assets.search_icon} alt='' className='w-5 h-5 mr-2' />
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type='text'
            placeholder='Search by make, model, or features'
            className='w-full h-full outline-none text-gray-500'
          />
          <img src={assets.filter_icon} alt='' className='w-5 h-5 ml-2' />
        </motion.div>
      </motion.div>

      {/* Cars grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'
      >
        <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>
          Showing {filteredCars.length} Cars
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
          {filteredCars.map((car, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.4 }}
              key={car._id || index}
            >
              <CarCard car={car} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Cars
