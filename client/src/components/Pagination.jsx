import React from 'react'
import { Button } from './ui/button'
const Pagination = ({totalpages,currentPage,onPageChange}) => {
  return (
    <div className='flex flex-row space-x-3 justify-center items-center'>
         <Button variant='outline' className='text-blue-500 p-4 hover:bg-blue-500  hover:text-white' onClick={()=>{onPageChange(currentPage-1)}} disabled={currentPage===1}>Prev</Button>
         <span className='text-white'>{`Page ${currentPage} of ${totalpages}`}</span>
         <Button variant='outline' className='text-blue-500 p-4 hover:bg-blue-500  hover:text-white' onClick={()=>{onPageChange(currentPage+1)}} disabled={currentPage===totalpages}>Next</Button>
    </div>
  )
}

export default Pagination