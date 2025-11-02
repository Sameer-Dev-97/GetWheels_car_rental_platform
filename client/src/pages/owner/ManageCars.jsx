import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import toast from 'react-hot-toast';
import { assets } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext'; // adjust path if your hook is exported from a different file

const ManageCars = () => {
  const { isOwner, axios, currency } = useAppContext();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOwnerCars = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/owner/cars');
      if (data.success) {
        setCars(data.cars || []);
      } else {
        toast.error(data.message || 'Failed to fetch cars');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const toggleAvailability = async (carId) => {
    try {
      const { data } = await axios.post('/api/owner/toggle-car', { carId });
      if (data.success) {
        toast.success(data.message);
        fetchOwnerCars();
      } else {
        toast.error(data.message || 'Failed to toggle availability');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Something went wrong');
    }
  };

const deleteCar = async (e, carId) => {
  e.stopPropagation();
  try {
    const confirmDelete = window.confirm('Are you sure you want to delete this car ?');
    if (!confirmDelete) return;
    // Use POST to match backend route
    const { data } = await axios.post('/api/owner/delete-car', { carId });
    if (data.success) {
      toast.success(data.message);
      fetchOwnerCars();
    } else {
      toast.error(data.message || 'Failed to delete car');
    }
  } catch (err) {
    toast.error(err.response?.data?.message || err.message || 'Something went wrong');
  }
};


  useEffect(() => {
    if (isOwner) fetchOwnerCars();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOwner]);

  return (
    <div className='px-4 pt-10 md:px-10 w-full'>
      <Title
        title='Manage Cars'
        subTitle='View all listed cars, update their details, or remove them from the booking platform.'
      />

      <div className='max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6'>
        <table className='w-full border-collapse text-left text-sm text-gray-600'>
          <thead className='text-gray-500'>
            <tr>
              <th className='p-3 font-medium'>Car</th>
              <th className='p-3 font-medium max-md:hidden'>Category</th>
              <th className='p-3 font-medium'>Price</th>
              <th className='p-3 font-medium max-md:hidden'>Status</th>
              <th className='p-3 font-medium'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td className='p-6' colSpan={5}>Loading...</td>
              </tr>
            ) : cars.length === 0 ? (
              <tr>
                <td className='p-6' colSpan={5}>No cars listed yet.</td>
              </tr>
            ) : (
              cars.map((car) => (
                <tr key={car._id} className='border-t border-borderColor'>
                  <td className='p-3 flex items-center gap-3'>
                    <img src={car.image} alt={`${car.brand} ${car.model}`} className='h-12 w-12 aspect-square rounded-md object-cover' />
                    <div className='max-md:hidden'>
                      <p className='font-medium'>{car.brand} {car.model}</p>
                      <p className='text-xs text-gray-500'>{car.seating_capacity} · {car.transmission}</p>
                    </div>
                  </td>

                  <td className='p-3 max-md:hidden'>{car.category}</td>

                  <td className='p-3'>{currency}{car.pricePerDay}/day</td>

                  <td className='p-3 max-md:hidden'>
                    <span className={`px-3 py-1 rounded-full text-xs ${car.isAvailable ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'}`}>
                      {car.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </td>

                  <td className='p-3 flex items-center gap-3'>
                    {/* Toggle availability */}
                    <button
                      onClick={() => toggleAvailability(car._id)}
                      className='p-1'
                      title={car.isAvailable ? 'Make unavailable' : 'Make available'}
                    >
                      <img src={car.isAvailable ? assets.eye_close_icon : assets.eye_icon} className='cursor-pointer' alt='toggle availability' />
                    </button>

                    {/* Delete (stop event propagation so toggle isn't accidentally triggered) */}
                    <button
                      onClick={(e) => deleteCar(e, car._id)}
                      className='p-1'
                      title='Delete car'
                    >
                      <img src={assets.delete_icon} alt='delete' className='cursor-pointer' />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCars;
