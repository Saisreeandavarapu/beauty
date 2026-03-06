import { memo } from "react";

const Hero = () => {
  return (
    <div>
      <section >

        
        <div className="flex justify-center pt-6 px-4">
          <header className="w-full lg:w-5/6 h-14 bg-black/20 rounded-full flex justify-between px-5 items-center">

            <div className="text-md text-white font-bold">LOGO</div>

            <div className="hidden md:flex gap-6 text-white text-sm font-bold tracking-wider">
              <a href="" className="hover:text-black/20 active:text-[#F37022]">Home</a>
              <a href="" className="hover:text-black/20 active:text-[#F37022]">Entertainment</a>
              <a href="" className="hover:text-black/20 active:text-[#F37022]">Shopping</a>
              <a href="" className="hover:text-black/20 active:text-[#F37022]">Toursim</a>
              <a href="" className="hover:text-black/20 active:text-[#F37022]">Pay Bills</a>
              <a href="" className="hover:text-black/20 active:text-[#F37022]">Hotels</a>
            </div>

            <button className="w-[110px] md:w-[131px] h-[40px] md:h-[46px] bg-[#F37022] text-white rounded-[15px]">
              Book Now
            </button>

          </header>
        </div>

        
        <section className="flex flex-col lg:flex-row justify-around items-center pt-10  px-6 gap-10">

         
          <div className="text-center lg:text-left">
            <div className="uppercase text-[#F37022] font-bold text-4xl md:text-5xl lg:text-6xl tracking-wider">
              Hi <br /> UserName!
            </div>

            <div className="text-[#666666] text-xl md:text-2xl lg:text-3xl font-bold tracking-wide mt-5">
              Home services at <br /> your doorstep
            </div>

            <button className="w-[180px] md:w-[200px] h-[60px] md:h-[70px] bg-[#F37022] text-white rounded-[15px] font-bold text-xl md:text-2xl lg:text-3xl mt-10 hover:bg-transparent hover:border-[1px] hover:border-[#F37022] hover:text-[#F37022]">
              Book Now
            </button>
          </div>

          
          <div className="grid grid-cols-2 gap-4">

            <div className="flex flex-col">
              <img src="/image1.jpg" alt="" className="w-[140px] md:w-[220px] lg:w-[300px] h-[350px] m-1" />
              <img src="/image copy.png" alt="" className="w-[140px] md:w-[220px] lg:w-[300px] h-auto m-1" />
            </div>

            <div className="flex flex-col">
              <img src="/image.png" alt="" className="w-[140px] md:w-[220px] lg:w-[300px] h-auto m-1" />
              <img src="/image copy 2.png" alt="" className="w-[140px] md:w-[220px] lg:w-[300px] h-[350px] m-1" />
            </div>

          </div>

        </section>

      </section>
    </div>
  );
};

export default memo(Hero);