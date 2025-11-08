import Image from "next/image";
import Slider from "./components/Slider";
import ProductList from "./components/ProductList";
import CategoriesList from "./components/CategoriesList";
// import { useContext, useEffect } from "react";
// import { WixClientContext } from "./context/wixContext";
// import { useWixContext } from "./hooks/useWixClient";
import { wixClientServer } from "@/lib/wixClientServer";
import { Suspense } from "react";

export default async function Home() {

  // const wixClient = useWixContext()



  // useEffect(() => {
  //   const getProducts = async () => {

  //     const res = await wixClient.products.queryProducts().find();
  //     console.log(res)
  //   }
  //   getProducts()
  // }, [wixClient])



  return (
    <div>

      <Slider />
      <div className="mt-24 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64">
        <h1 className="text-2xl">Featured Product</h1>
        <Suspense fallback={"loading"}>

          <ProductList category={process.env.NEXT_PUBLIC_ALL_CATEGORY!} limit={4} />
        </Suspense>
      </div>
      <div className="mt-24 ">
        <h1 className="text-2xl px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 mb-12">Categories</h1>
        <Suspense fallback={"loading"}>

          <CategoriesList />
        </Suspense>
      </div>
      <div className="mt-24 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64">
        <h1 className="text-2xl">New Products</h1>
        {/* <ProductList /> */}
      </div>
    </div>
  );
}
