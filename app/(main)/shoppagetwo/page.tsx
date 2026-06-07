import ShopPageTwo from '@/components/pages/shop-pages/ShopPageTwo'
import { SearchParams } from '@/types'
import React from 'react'

const ShoppageTwoWrapper = async (props:{searchParams:Promise<SearchParams>}) => {
  const searchParams = await props.searchParams;
  return (
    <div>
        <ShopPageTwo searchParams={searchParams}/>
    </div>
  )
}

export default ShoppageTwoWrapper