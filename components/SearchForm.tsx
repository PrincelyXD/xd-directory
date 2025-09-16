import React from 'react'
import Form from "next/form"
import ResetFormButton from './ResetFormButton'
import { Search } from 'lucide-react'

const SearchForm = ({query}:{query?:string}) => {
  

   
  return (
   <Form action="/" scroll={false} className="search-form">
        <input
         type="text"
         defaultValue={query}
            name="query"
            className='search-input'
            placeholder="Search for startups, entrepreneurs, or ideas..."
         />

       { query&& <ResetFormButton/>}

       <button
         type="submit"
         className="search-btn text-white">
           <Search/>
         </button>
   </Form>
  )
}

export default SearchForm
