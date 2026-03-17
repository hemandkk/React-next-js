import  {useState, } from 'react'

import { toast } from 'sonner'
const useFetch = (callBack)=>{

    const [data, setData ] = useState(undefined)
    const [loading, setLoading] = useState(null)
    const [error, setError ] = useState(null)
    const fn = async(...args)=>{
            setLoading(true)
            setError(null)
            try {
                const response = await callBack(...args)
                setData(response)
                setError(null)
            } catch (error) {
                setError(error)
                toast.error(error?.message || "Something went wrong")
            } finally{
                setLoading(false)
            }
    }

    return {error, loading, data, fn, setData}
}
export  default useFetch