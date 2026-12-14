import axios from 'axios'
import { children, createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useUser, useAuth } from '@clerk/react'
import { toast } from 'react-hot-toast'


axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL

const AppContext = createContext();

export const AppProvider = ({ children }) => {

    const currency = import.meta.env.CURRENCY_SYMBOL || '₹'
    const navigate = useNavigate();
    const { user, isLoaded } = useUser();
    const { getToken } = useAuth();

    const [isOwner, setIsOwner] = useState(false)
    const [showHotelReg, setShowHotelReg] = useState(false)
    const [recentSearchedCities, setRecentSearchedCities] = useState([])
    const [searchedCities, setSearchedCities] = useState([])
    const [rooms, setrooms] = useState([])

    // create function for fetch room from db to display on Ui
    const fetchRooms = async ()=> {
        try {
            const {data} = await axios.get('/api/rooms')
            if(data.success){
                setrooms(data.rooms)
            }else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }



    const fetchUser = async () => {
        try {
 
            const { data } = await axios.get('/api/user',
                { headers: { Authorization: `Bearer ${await getToken()}` } })
            if (data.success) {
                setIsOwner(data.role === "hotelOwner")
                setSearchedCities(data.recentSearchedCities)
            } else {
                // Retry fetching user details
                setTimeout(() => {
                    fetchUser()
                }, 5000)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => {
        if (isLoaded && user) fetchUser()
    }, [isLoaded,user])

    useEffect(() => {
        fetchRooms()
    }, [])

    const value = {
        currency, navigate, user, getToken, isOwner, setIsOwner, axios, showHotelReg, setShowHotelReg, recentSearchedCities, setRecentSearchedCities, searchedCities, setSearchedCities, rooms, setrooms
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => useContext(AppContext)

