// import { createContext, useState, useEffect, useContext } from "react";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { useNavigate } from "react-router-dom";

// axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

// export const AppContext = createContext();

// export const AppProvider = ({ children }) => {
//   const navigate = useNavigate();
//   const currency = import.meta.env.VITE_CURRENCY;

//   const [token, setToken] = useState(null);
//   const [user, setUser] = useState(null);
//   const [isOwner, setIsOwner] = useState(false);
//   const [showLogin, setShowLogin] = useState(false);
//   const [pickupDate, setPickupDate] = useState("");
//   const [returnDate, setReturnDate] = useState("");
//   const [cars, setCars] = useState([]);

//   // ✅ Fetch logged-in user details
//   const fetchUser = async () => {
//     try {
//       const { data } = await axios.get("/api/user/data");
//       if (data.success) {
//         setUser(data.user);
//         setIsOwner(data.user.role === "owner");
//       } else {
//         toast.error(data.message || "Failed to fetch user data");
//         navigate("/");
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Error fetching user");
//     }
//   };

//   // ✅ Fetch all cars from the server
//   const fetchCars = async () => {
//     try {
//       const { data } = await axios.get("/api/user/cars");
//       if (data.success) {
//         setCars(data.cars);
//       } else {
//         toast.error(data.message || "Failed to fetch cars");
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Error fetching cars");
//     }
//   };

//   // ✅ Log out the user
//   const logout = () => {
//     localStorage.removeItem("token");
//     setToken(null);
//     setUser(null);
//     setIsOwner(false);
//     axios.defaults.headers.common["Authorization"] = "";
//     toast.success("You have been logged out");
//     navigate("/");
//   };

//   // ✅ Retrieve token from local storage on app start
//   useEffect(() => {
//     const storedToken = localStorage.getItem("token");
//     if (storedToken) {
//       setToken(storedToken);
//     }
//   }, []);

//   // ✅ When token changes, set header & fetch user
//   useEffect(() => {
//     if (token) {
//   axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
//   fetchUser();
// }

//   }, [token]);

//   const value = {
//     navigate,
//     currency,
//     axios,
//     user,
//     setUser,
//     token,
//     setToken,
//     isOwner,
//     setIsOwner,
//     fetchUser,
//     showLogin,
//     setShowLogin,
//     logout,
//     fetchCars,
//     cars,
//     setCars,
//     pickupDate,
//     setPickupDate,
//     returnDate,
//     setReturnDate,
//   };

//   return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
// };

// export const useAppContext = () => {
//   return useContext(AppContext);
// };


import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY;

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [cars, setCars] = useState([]);

  // ✅ Function to check if user is logged in
  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/user/data");
      if (data.success) {
        setUser(data.user);
        setIsOwner(data.user.role === "owner");
      } else {
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // ✅ Function to fetch all cars from the server
  // const fetchCars = async () => {
  //   try {
  //     const { data } = await axios.get("/api/user/cars");
  //     if (data.success) {
  //       setCars(data.cars);
  //     } else {
  //       toast.error(data.message);
  //     }
  //   } catch (error) {
  //     toast.error(error.response?.data?.message || error.message);
  //   }
  // };

  // inside fetchCars in AppContext.jsx (or wherever you fetch)
const fetchCars = async () => {
  try {
    const { data } = await axios.get("/api/user/cars");
    if (data.success) {
      // if user is available in context, exclude their own cars
      const filtered = user
        ? data.cars.filter((c) => String(c.owner) !== String(user._id))
        : data.cars;

      setCars(filtered);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};


  // ✅ Function to log out the user
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setIsOwner(false);
    delete axios.defaults.headers.common["Authorization"];
    toast.success("You have been logged out");
    navigate("/");
  };

  // ✅ Retrieve the token from local storage on mount
 useEffect(() => {
  const storedToken = localStorage.getItem("token");
  if (storedToken) {
    setToken(storedToken);
    axios.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
    fetchUser();
  }
  fetchCars();
}, []);

  // ✅ Whenever token changes, refresh user data
useEffect(() => {
  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    fetchUser();
  }
}, [token]);

  const value = {
    navigate,
    currency,
    axios,
    user,
    setUser,
    toast,
    token,
    setToken,
    isOwner,
    setIsOwner,
    fetchUser,
    showLogin,
    setShowLogin,
    logout,
    fetchCars,
    cars,
    setCars,
    pickupDate,
    setPickupDate,
    returnDate,
    setReturnDate,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
