import Image from "next/image";


export default function Home() {
  return (
    <div className="bg">
      <div className="text mx-190 text-2xl w-full">
          <h1>ЧТОБЫ ПОНИМАТЬ НУЖНО ЗНАТЬ</h1>
        </div>
      <header className="">
        <div className="flex justify-center">
        <img src="i (4).png" alt="Logo"  className="logo"/>
        </div>
        <div className="text-xl ">
          <a href="/login" className="mx-10 ga border border-amber-600   rounded-xl p-3 space-y-3 shadow-xl w-xl">Вход</a>
          <a href="/register " className="mx-378 ga border border-amber-600 rounded-xl p-5 space-y-3 shadow-xl w-xl">Регистрация</a>
        </div>
          <div className="mx-145 space-x-135">
            <a href="">Каталог</a>
        
          
            <a href="" > О нас</a>
          </div>
          <div className="mx-215 text-3xl w-full">
          <a href="" >⇓ VIP ⇓</a>
          </div>
      </header>

      <section>
        <div className="flex gap-8 m-6">
         <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl">
          <a href="" className="ee  text-blue-400">ВЕРИТИ - БУ</a>
          <img src="i (4) (1).png" alt="#" className="wi"/>
        </div>
 <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl">
          <a href="" className="ee text-blue-400 ">ПИРОЖКИ С ПАВИДЛОМ - 1979г.</a>
          <img src="PIROGI.png" alt="#" className="wi"/>
        </div>
        <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl">
          <a href="" className="ee  text-blue-400">ГОЛДА 12500 - (АББРЕВИАТУРА) К.А.Б.И.Л.</a>
          <img src="GOLDA (5).png" alt="#" className="wi"/>
        </div>
        </div>
        <div className="flex gap-8 m-6">
          <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl">
          <a href="" className="ee  text-blue-400">КОЧ - РАРИТЕТ С БИТВЫ 1487г.</a>
          <img src="KOch(5).png" alt="#" className="wi"/>
        </div>
         <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl">
          <a href="" className="ee  text-blue-400">ПАНТЕРКА - КАЗАНСКАЯ</a>
          <img src="orig.png" alt="#" className="wi"/>
        </div>
                 <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl">
          <a href="" className="ee  text-blue-400">СВИНОБОРМАТАНИЕ - ПРИЛОЖЕНИЕ</a>
          <img src="SVIN.png" alt="#" className="wi"/>
        </div>
        </div>
        <div className="text mx-225 text-2xl w-full">
          <h1>УСЛУГИ</h1>
        </div>
            <div className="flex gap-8 m-6">
<div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl">
          <a href="" className="ee  text-blue-400">АЛЕКСАНДР ПИСТОЛЕТОВ - ПЕСНИ НА КОРПОРАТИВ</a>
          <img src="image.png" alt="#" className="wi"/>
        </div>
        <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl">
          <a href="" className="ee  text-blue-400">ЧУЛОВ ИВАН - ПРОФ СОМЕЛЬЕ</a>
          <img src="i (6).png" alt="#" className="wi"/>
        </div>
                <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl">
          <a href="" className="ee  text-blue-400">БО СИНН - МАСТЕР НА ВСЕ РУКИ</a>
          <img src="BO SIN 2.png" alt="#" className="wi"/>
        </div>
            </div>
      </section>
    </div>
  );
}