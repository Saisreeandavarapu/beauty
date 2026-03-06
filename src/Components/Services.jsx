import { memo } from "react";
import { MapPin, SearchIcon, ShoppingBag } from "lucide-react";
import Heading from "./Heading";
import SeeAll from "./SeeAll";
import product from "../data/data";

const Services = () => {
  return (
    <div className="px-4 md:px-10">
     
      
        
      <Heading title="Our Services"/>

      
      <div className="w-full flex flex-col md:flex-row gap-6 mt-6">
        
        <div className="w-full md:w-1/2 h-24 md:h-28 bg-[#F37022] text-2xl md:text-4xl text-white font-bold flex items-center gap-6 md:gap-10 justify-center rounded-3xl">
          <img
            src="/image copy 3.png"
            alt=""
            className="w-[60px] h-[60px] md:w-[100px] md:h-[100px]"
          />
          Beauty
        </div>

        <div className="w-full md:w-1/2 h-24 md:h-28 border-[1px] border-[#F37022] text-2xl md:text-4xl text-[#F37022] font-bold flex items-center gap-6 md:gap-10 justify-center rounded-3xl">
          <img
            src="/image copy 4.png"
            alt=""
            className="w-[60px] h-[60px] md:w-[100px] md:h-[100px]"
          />
          Home Services
        </div>
      </div>

     
      <div className="flex flex-col md:flex-row md:justify-between items-center gap-6 mt-8">
        
        <div className="w-full md:w-72 h-12 bg-[#F37022] text-white flex gap-4 items-center rounded-md text-lg md:text-2xl justify-center">
          <MapPin className="text-white" />
          Vishakapatanam
        </div>

        <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-start">
          
          <div className="w-full md:w-72 h-10 border-[1px] border-[#F37022] text-[#F37022] flex gap-4 items-center rounded-md text-lg md:text-xl justify-between px-5">
            Search
            <SearchIcon />
          </div>

          <ShoppingBag className="text-[#F37022]" size={32} />
        </div>
      </div>
    <section className="px-4 md:px-10 mt-10">
  {/* Salon for Women - Section 1 */}
  <div className="flex justify-between items-center">
    <Heading title="Salon for Women" />
    <SeeAll />
  </div>

  <div className="flex gap-6 mt-6 overflow-x-auto pb-4">
    {product.slice(0, 5).map((item) => (
      <div
        key={item.id}
        className="flex-shrink-0 w-[250px] h-[300px] border-[1px] border-[#F37022] rounded-md"
      >
        <div className="text-[#F37022] font-bold text-xl p-5 text-center">
          {item.name}
        </div>
        <img src={item.image} alt={item.name} className="w-full h-[200px] object-cover" />
      </div>
    ))}
  </div>
</section>

<section className="px-4 md:px-10 mt-10">
  {/* Salon for Women - Section 2 */}
  <div className="flex justify-between items-center">
    <Heading title="Salon for Women" />
    <SeeAll />
  </div>

  <div className="flex gap-6 mt-6 overflow-x-auto pb-4">
    {product.slice(5, 8).map((item) => (
      <div
        key={item.id}
        className="flex-shrink-0 w-[250px] h-[300px] border-[1px] border-[#F37022] rounded-md"
      >
        <div className="text-[#F37022] font-bold text-xl p-5 text-center">
          {item.name}
        </div>
        <img src={item.image} alt={item.name} className="w-full h-[200px] object-cover" />
      </div>
    ))}
  </div>
</section>

<section className="px-4 md:px-10 mt-10">
  {/* Salon for Men */}
  <div className="flex justify-between items-center">
    <Heading title="Salon for Men" />
    <SeeAll />
  </div>

  <div className="flex gap-6 mt-6 overflow-x-auto pb-4">
    {product.slice(8, 12).map((item) => (
      <div
        key={item.id}
        className="flex-shrink-0 w-[250px] h-[300px] border-[1px] border-[#F37022] rounded-md"
      >
        <div className="text-[#F37022] font-bold text-xl p-5 text-center">
          {item.name}
        </div>
        <img src={item.image} alt={item.name} className="w-full h-[200px] object-cover" />
      </div>
    ))}
  </div>
</section>

<section className="px-4 md:px-10 mt-10">
  {/* Spa for Women */}
  <div className="flex justify-between items-center">
    <Heading title="Spa for Women" />
    <SeeAll />
  </div>

  <div className="flex gap-6 mt-6 overflow-x-auto pb-4">
    {product.slice(12, 15).map((item) => (
      <div
        key={item.id}
        className="flex-shrink-0 w-[250px] h-[300px] border-[1px] border-[#F37022] rounded-md"
      >
        <div className="text-[#F37022] font-bold text-xl p-5 text-center">
          {item.name}
        </div>
        <img src={item.image} alt={item.name} className="w-full h-[200px] object-cover" />
      </div>
    ))}
  </div>
</section>
    </div>
  );
};

export default memo(Services);